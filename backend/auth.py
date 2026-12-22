import os
import secrets

from fastapi import Request
from fastapi.responses import JSONResponse

SESSION_TOKEN = os.environ.get("CODEBOOK_SESSION_TOKEN", "")

async def verify_session(request: Request, call_next):

    if request.url.path in ("/", "/health"):
        return await call_next(request)

    supplied_token = request.headers.get(
        "X-CodeBook-Token", ""
    )

    if not SESSION_TOKEN or not secrets.compare_digest(
        supplied_token.encode("utf-8"),
        SESSION_TOKEN.encode("utf-8")
    ):
        return JSONResponse(
            status_code=401,
            content={"detail": "Unauthorized CodeBook request"}
        )

    return await call_next(request)
