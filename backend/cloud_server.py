import os
import json
import time
import logging

from threading import BoundedSemaphore
from typing import Literal
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware


from fastapi.responses import (
    JSONResponse,
    StreamingResponse
)

from pydantic import BaseModel, Field

from cloud_limits import limiter
from cloud_security import CloudSecurityMiddleware

from user_auth import require_user
from user_limits import consume_user_quota

from ai_brain import (
    ask_ai,
    stream_ai,
    API_KEY,
    MODEL,
    get_error_status,
    get_safe_error_message
)


# ==========================================
# APPLICATION CONFIGURATION
# ==========================================

app = FastAPI(
    title="CodeBook Cloud API",
    version="1.2.0",
    docs_url=None,
    redoc_url=None,
    openapi_url=None
)

app.add_middleware(CloudSecurityMiddleware)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://code-book-phi.vercel.app",
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=[
        "Authorization",
        "Content-Type"
    ],
    max_age=600
)
logging.getLogger("httpx").setLevel(logging.WARNING)

AI_ENABLED = (
    os.getenv("CODEBOOK_CLOUD_AI_ENABLED", "false")
    .lower() == "true"
)

AI_SLOTS = BoundedSemaphore(2)


# ==========================================
# REQUEST VALIDATION
# ==========================================

class HistoryMessage(BaseModel):

    role: Literal["user", "assistant", "model"]

    content: str = Field(
        min_length=1,
        max_length=4000
    )


class ChatRequest(BaseModel):

    message: str = Field(
        min_length=1,
        max_length=20000
    )

    mode: Literal[
        "chat",
        "explain",
        "generate",
        "debug",
        "error",
        "interview",
        "tutor"
    ] = "chat"

    subject: str = Field(
        default="General",
        max_length=100
    )

    history: list[HistoryMessage] = Field(
        default_factory=list,
        max_length=10
    )


# ==========================================
# AI ACCESS CONTROL
# ==========================================

def prepare_ai_request(user):

    if not AI_ENABLED:

        raise HTTPException(
            status_code=503,
            detail="Cloud AI is currently disabled."
        )

    if not API_KEY:

        raise HTTPException(
            status_code=503,
            detail="AI service is not configured."
        )

    limiter.check()

    consume_user_quota(user["id"])


# ==========================================
# HOME ENDPOINT
# ==========================================

@app.get("/")
def home():

    return {
        "application": "CodeBook Cloud API",
        "version": "1.2.0",
        "status": "running"
    }


# ==========================================
# HEALTH ENDPOINT
# ==========================================

@app.get("/health")
def health():

    return {
        "status": "online",
        "version": "1.2.0",
        "streaming": True,
        "authentication_required": True,
        "persistent_quotas": True,
        "ai_enabled": AI_ENABLED
    }


# ==========================================
# AUTHENTICATED USER
# ==========================================

@app.get("/auth/me")
async def authenticated_user(
    user=Depends(require_user)
):

    return {
        "success": True,
        "authenticated": True,
        "user_id": user["id"]
    }


# ==========================================
# NORMAL AI RESPONSE
# ==========================================

@app.post("/chat")
def chat(
    request: ChatRequest,
    user=Depends(require_user)
):

    if not AI_SLOTS.acquire(blocking=False):

        raise HTTPException(
            status_code=429,
            detail="AI service is busy. Try again later."
        )

    try:

        prepare_ai_request(user)

        try:

            return ask_ai(
                message=request.message,
                mode=request.mode,
                subject=request.subject,
                history=[
                    item.model_dump()
                    for item in request.history
                ]
            )

        except Exception as error:

            status = get_error_status(error)

            return JSONResponse(
                status_code=429 if status == 429 else 502,
                content={
                    "success": False,
                    "detail": get_safe_error_message(error)
                }
            )

    finally:

        AI_SLOTS.release()


# ==========================================
# STREAMING AI RESPONSE
# ==========================================

@app.post("/chat/stream")
def chat_stream(
    request: ChatRequest,
    user=Depends(require_user)
):

    if not AI_ENABLED or not API_KEY:

        raise HTTPException(
            status_code=503,
            detail="Cloud AI is currently unavailable."
        )

    def generate():

        generator = None
        acquired = False

        start = time.perf_counter()
        received = False

        try:

            acquired = AI_SLOTS.acquire(
                blocking=False
            )

            if not acquired:

                raise HTTPException(
                    status_code=429,
                    detail="AI service is busy."
                )

            prepare_ai_request(user)

            yield json.dumps({
                "type": "start",
                "model": MODEL
            }) + "\n"

            generator = stream_ai(
                message=request.message,
                mode=request.mode,
                subject=request.subject,
                history=[
                    item.model_dump()
                    for item in request.history
                ]
            )

            for chunk in generator:

                if not chunk:
                    continue

                received = True

                yield json.dumps({
                    "type": "chunk",
                    "content": chunk
                }, ensure_ascii=False) + "\n"

            if not received:

                raise RuntimeError(
                    "Empty AI response."
                )

            elapsed = round(
                time.perf_counter() - start,
                2
            )

            yield json.dumps({
                "type": "done",
                "response_time": elapsed
            }) + "\n"

        except HTTPException as error:

            yield json.dumps({
                "type": "error",
                "message": error.detail,
                "status": error.status_code
            }) + "\n"

        except Exception as error:

            yield json.dumps({
                "type": "error",
                "message": get_safe_error_message(error),
                "status": get_error_status(error)
            }) + "\n"

        finally:

            try:

                if generator is not None:
                    generator.close()

            except Exception:
                pass

            finally:

                if acquired:
                    AI_SLOTS.release()

    return StreamingResponse(
        generate(),
        media_type="application/x-ndjson",
        headers={
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        }
    )