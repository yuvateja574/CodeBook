import os
from pathlib import Path
from uuid import UUID

import httpx

from dotenv import load_dotenv
from fastapi import Header, HTTPException


load_dotenv(
    Path(__file__).resolve().parent / ".env"
)

SUPABASE_URL = os.getenv(
    "SUPABASE_URL", ""
).rstrip("/")

SUPABASE_KEY = os.getenv(
    "SUPABASE_PUBLISHABLE_KEY", ""
)


async def require_user(
    authorization: str = Header(default="")
):

    if not SUPABASE_URL or not SUPABASE_KEY:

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

        async with httpx.AsyncClient(
            timeout=5.0,
            follow_redirects=False
        ) as client:

            response = await client.get(
                f"{SUPABASE_URL}/auth/v1/user",
                headers={
                    "apikey": SUPABASE_KEY,
                    "Authorization": f"Bearer {token}"
                }
            )

    except httpx.RequestError:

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

        raise HTTPException(
            status_code=503,
            detail="Unable to verify authentication."
        )

    try:

        user = response.json()

        user_id = str(UUID(user["id"]))

    except (ValueError, KeyError, TypeError):

        raise HTTPException(
            status_code=503,
            detail="Invalid authentication response."
        )

    if not user.get("email_confirmed_at"):

        raise HTTPException(
            status_code=403,
            detail="Email verification required."
        )

    return {
        "id": user_id
    }