import json
import time
import logging

from typing import Literal

from fastapi import FastAPI, Depends, HTTPException

from fastapi.responses import (
    JSONResponse,
    StreamingResponse
)

from pydantic import BaseModel, Field

from cloud_auth import require_cloud_token
from cloud_limits import limiter
from cloud_security import CloudSecurityMiddleware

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
    version="1.1.0",
    docs_url=None,
    redoc_url=None,
    openapi_url=None
)

logging.getLogger("httpx").setLevel(logging.WARNING)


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
# HOME ENDPOINT
# ==========================================

@app.get("/")
def home():

    return {
        "application": "CodeBook Cloud API",
        "version": "1.1.0",
        "status": "running"
    }


# ==========================================
# HEALTH ENDPOINT
# ==========================================

@app.get("/health")
def health():

    return {
        "status": "online",
        "version": "1.1.0",
        "streaming": True
    }


# ==========================================
# NORMAL AI RESPONSE
# ==========================================

@app.post("/chat")
def chat(
    request: ChatRequest,
    authenticated=Depends(require_cloud_token)
):

    if not API_KEY:

        raise HTTPException(
            status_code=503,
            detail="AI service is not configured."
        )

    limiter.check()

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


# ==========================================
# STREAMING AI RESPONSE
# ==========================================

@app.post("/chat/stream")
def chat_stream(
    request: ChatRequest,
    authenticated=Depends(require_cloud_token)
):

    if not API_KEY:

        raise HTTPException(
            status_code=503,
            detail="AI service is not configured."
        )

    limiter.check()

    def generate():

        generator = None

        start = time.perf_counter()

        received = False

        try:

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

        except Exception as error:

            yield json.dumps({
                "type": "error",
                "message": get_safe_error_message(error),
                "status": get_error_status(error)
            }) + "\n"

        finally:

            if generator is not None:

                try:
                    generator.close()

                except Exception:
                    pass

    return StreamingResponse(
        generate(),
        media_type="application/x-ndjson",
        headers={
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        }
    )
    from cloud_security import CloudSecurityMiddleware

app.add_middleware(CloudSecurityMiddleware)