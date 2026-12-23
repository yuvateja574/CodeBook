import os
import secrets

from fastapi import Header, HTTPException


def require_cloud_token(
    authorization: str = Header(default="")
):
    expected = os.getenv("CODEBOOK_CLOUD_TOKEN", "")

    if len(expected) < 32:
        raise HTTPException(
            status_code=503,
            detail="Cloud authentication is not configured."
        )

    scheme, _, token = authorization.partition(" ")

    if (
        scheme.lower() != "bearer"
        or not secrets.compare_digest(
            token.encode("utf-8"),
            expected.encode("utf-8")
        )
    ):
        raise HTTPException(
            status_code=401,
            detail="Unauthorized request."
        )