
import os
import logging

from pathlib import Path
from uuid import UUID

import httpx

from dotenv import load_dotenv
from fastapi import Header, HTTPException


load_dotenv(
    Path(__file__).resolve().parent / ".env"
)

logger = logging.getLogger("uvicorn.error")

SUPABASE_URL = os.getenv(
    "SUPABASE_URL", ""
).strip().rstrip("/")

SUPABASE_KEY = os.getenv(
    "SUPABASE_PUBLISHABLE_KEY", ""
).strip()


async def require_user(
    authorization: str = Header(default="")
):

    if not SUPABASE_URL or not SUPABASE_KEY:

        logger.error(
            "Supabase authentication configuration missing."
        )

        raise HTTPException(
            status_code=503,
            detail="Authentication is not configured."
        )

    scheme, _, token = authorization.partition(" ")

    if (
        scheme.lower() != "bearer"
        or not token
        or len(token) > 16384
        or any(char.isspace() for char in token)
    ):

        raise HTTPException(
            status_code=401,
            detail="Authentication required."
        )

    try:

        timeout = httpx.Timeout(
            20.0,
            connect=10.0
        )

        async with httpx.AsyncClient(
            timeout=timeout,
            follow_redirects=False
        ) as client:

            response = await client.get(
                f"{SUPABASE_URL}/auth/v1/user",
                headers={
                    "apikey": SUPABASE_KEY,
                    "Authorization": f"Bearer {token}"
                }
            )

        logger.info(
            "Supabase authentication HTTP status: %s",
            response.status_code
        )

    except httpx.TimeoutException as error:

        logger.warning(
            "Supabase authentication timeout: %s",
            type(error).__name__
        )

        raise HTTPException(
            status_code=503,
            detail="Authentication service timed out."
        )

    except httpx.RequestError as error:

        logger.error(
            "Supabase connection failure: %s",
            type(error).__name__
        )

        raise HTTPException(
            status_code=503,
            detail="Authentication service unavailable."
        )

    if response.status_code in (401, 403):

        raise HTTPException(
            status_code=401,
            detail="Invalid or expired session."
        )

    if response.status_code != 200:

        logger.warning(
            "Supabase verification failed: HTTP %s",
            response.status_code
        )

        raise HTTPException(
            status_code=503,
            detail="Unable to verify authentication."
        )

    try:

        user = response.json()

        user_id = str(UUID(user["id"]))

    except (ValueError, KeyError, TypeError):

        logger.error(
            "Invalid Supabase authentication response."
        )

        raise HTTPException(
            status_code=503,
            detail="Invalid authentication response."
        )

    if not user.get("email_confirmed_at"):

        raise HTTPException(
            status_code=403,
            detail="Email verification required."
        )

    logger.info(
        "Supabase authentication successful."
    )

    return {
        "id": user_id
    }
