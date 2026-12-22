import json
import time
import logging

from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

from pydantic import BaseModel, Field

from brain import (
    ask_ai,
    stream_ai,
    get_available_models,
    MODEL,
    API_KEY
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("codebook-ai")

app = FastAPI(
    title="CodeBook AI Backend",
    version="1.0.0"
)

# Allow local React development and preview
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:4173",
        "http://127.0.0.1:4173"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)


class ChatMessage(BaseModel):

    role: Literal["user", "assistant"]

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
        "debug",
        "generate",
        "error",
        "interview",
        "tutor"
    ] = "chat"

    subject: str = Field(
        default="General",
        max_length=100
    )

    history: list[ChatMessage] = Field(
        default_factory=list,
        max_length=10
    )


@app.get("/")
def home():

    return {
        "application": "CodeBook AI",
        "status": "running",
        "version": "1.0.0"
    }


@app.get("/health")
def health():

    return {
        "status": "online",
        "api_configured": bool(API_KEY),
        "model": MODEL
    }


@app.get("/models")
def models():

    try:

        return {
            "current_model": MODEL,
            "available_models": get_available_models()
        }

    except Exception as error:

        logger.exception(
            "Model lookup failed: %s",
            type(error).__name__
        )

        raise HTTPException(
            status_code=502,
            detail="Unable to retrieve Gemini models."
        )


@app.post("/chat")
def chat(request: ChatRequest):

    start = time.perf_counter()

    try:

        response = ask_ai(
            message=request.message,
            mode=request.mode,
            subject=request.subject,
            history=[
                item.model_dump()
                for item in request.history
            ]
        )

        return {
            "success": True,
            "response": response,
            "model": MODEL,
            "response_time": round(
                time.perf_counter() - start,
                2
            )
        }

    except Exception as error:

        logger.exception(
            "Chat failed: %s",
            type(error).__name__
        )

        raise HTTPException(
            status_code=502,
            detail=(
                "AI response unavailable. "
                "Check API configuration, model and quota."
            )
        )


@app.post("/chat/stream")
def chat_stream(request: ChatRequest):

    def generate():

        start = time.perf_counter()
        first_chunk = True

        try:

            for text in stream_ai(
                message=request.message,
                mode=request.mode,
                subject=request.subject,
                history=[
                    item.model_dump()
                    for item in request.history
                ]
            ):

                if first_chunk:

                    yield json.dumps({
                        "type": "start",
                        "model": MODEL,
                        "first_response_time": round(
                            time.perf_counter() - start,
                            2
                        )
                    }) + "\n"

                    first_chunk = False

                yield json.dumps({
                    "type": "chunk",
                    "content": text
                }) + "\n"

            yield json.dumps({
                "type": "done",
                "response_time": round(
                    time.perf_counter() - start,
                    2
                )
            }) + "\n"

        except Exception as error:

            logger.exception(
                "Streaming failed: %s",
                type(error).__name__
            )

            yield json.dumps({
                "type": "error",
                "message": "AI response unavailable."
            }) + "\n"

    return StreamingResponse(
        generate(),
        media_type="application/x-ndjson",
        headers={
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff"
        }
    )

from auth import verify_session

app.middleware("http")(verify_session)
