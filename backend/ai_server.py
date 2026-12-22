
import os
import json
import time
import secrets
import logging

from typing import Literal

from fastapi import FastAPI, Request

from fastapi.responses import (
    JSONResponse,
    StreamingResponse
)

from pydantic import BaseModel, Field

from ai_brain import (
    ask_ai,
    stream_ai,
    get_error_status,
    get_safe_error_message,
    MODEL,
    API_KEY
)


app = FastAPI(
    title="CodeBook AI",
    version="2.1.0",
    docs_url=None,
    redoc_url=None,
    openapi_url=None
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(message)s"
)

logger = logging.getLogger("codebook.ai")

SESSION_TOKEN = os.getenv(
    "CODEBOOK_SESSION_TOKEN", ""
)


# Secure authentication

@app.middleware("http")
async def authenticate(request: Request, call_next):

    if request.url.path in ("/", "/health"):

        return await call_next(request)

    token = request.headers.get(
        "X-CodeBook-Token", ""
    )

    if not SESSION_TOKEN or not secrets.compare_digest(
        token.encode("utf-8"),
        SESSION_TOKEN.encode("utf-8")
    ):

        return JSONResponse(
            status_code=401,
            content={
                "detail": "Unauthorized CodeBook request"
            }
        )

    return await call_next(request)


# Request validation

class HistoryMessage(BaseModel):

    role: Literal["user", "assistant", "model"]

    content: str = Field(
        min_length=1,
        max_length=20000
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


# Home endpoint

@app.get("/")
def home():

    return {
        "application": "CodeBook AI",
        "version": "2.1.0",
        "status": "running"
    }


# Health endpoint

@app.get("/health")
def health():

    return {
        "status": "online",
        "api_configured": bool(API_KEY),
        "authentication_configured": bool(SESSION_TOKEN),
        "model": MODEL,
        "version": "2.1.0",
        "retry_enabled": True
    }


# Normal AI response

@app.post("/chat")
def chat(request: ChatRequest):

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

        logger.error(
            "AI request failed: %s, status=%s",
            type(error).__name__,
            status
        )

        return JSONResponse(
            status_code=429 if status == 429 else 502,
            content={
                "success": False,
                "detail": get_safe_error_message(error)
            }
        )


# Live streaming response

@app.post("/chat/stream")
def chat_stream(request: ChatRequest):

    def generate():

        start = time.perf_counter()

        received = False

        ai_stream = None

        try:

            yield json.dumps({
                "type": "start",
                "model": MODEL
            }) + "\n"

            ai_stream = stream_ai(
                message=request.message,
                mode=request.mode,
                subject=request.subject,
                history=[
                    item.model_dump()
                    for item in request.history
                ]
            )

            for chunk in ai_stream:

                if chunk:

                    received = True

                    yield json.dumps({
                        "type": "chunk",
                        "content": chunk
                    }) + "\n"

            if not received:

                raise RuntimeError(
                    "Empty AI response"
                )

            elapsed = round(
                time.perf_counter() - start,
                2
            )

            logger.info(
                "AI streaming completed in %.2f seconds",
                elapsed
            )

            yield json.dumps({
                "type": "done",
                "response_time": elapsed
            }) + "\n"

        except Exception as error:

            status = get_error_status(error)

            logger.error(
                "AI streaming failed: %s, status=%s",
                type(error).__name__,
                status
            )

            yield json.dumps({
                "type": "error",
                "message": get_safe_error_message(error),
                "status": status
            }) + "\n"

        finally:

            if ai_stream is not None:

                try:
                    ai_stream.close()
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


# CodeBook Database Integration

from database_schema import initialize_database
from database_routes import router as database_router

initialize_database()

app.include_router(database_router)
