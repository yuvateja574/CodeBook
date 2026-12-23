import os
import ssl
import logging

from pathlib import Path
from uuid import UUID
from urllib.parse import urlsplit, unquote

import pg8000.dbapi

from dotenv import load_dotenv
from fastapi import HTTPException


load_dotenv(
    Path(__file__).resolve().parent / ".env"
)

logger = logging.getLogger("codebook.quota")


def get_database_connection():

    database_url = os.getenv(
        "CODEBOOK_DATABASE_URL", ""
    )

    certificate = os.getenv(
        "PGSSLROOTCERT", ""
    )

    if not database_url or not certificate:
        raise RuntimeError(
            "Database configuration is incomplete."
        )

    config = urlsplit(database_url)

    if config.scheme not in ("postgresql", "postgres"):
        raise ValueError("Invalid database URL.")

    if not config.hostname or not config.username:
        raise ValueError("Missing connection details.")

    ssl_context = ssl.create_default_context(
        cafile=certificate
    )

    return pg8000.dbapi.connect(
        host=config.hostname,
        port=config.port or 5432,
        database=unquote(config.path.lstrip("/")),
        user=unquote(config.username),
        password=unquote(config.password or ""),
        ssl_context=ssl_context,
        timeout=5
    )


def consume_user_quota(user_id: str):

    try:
        verified_id = str(UUID(user_id))

    except (ValueError, TypeError):
        raise HTTPException(
            status_code=401,
            detail="Invalid user identity."
        )

    connection = None

    try:

        connection = get_database_connection()

        cursor = connection.cursor()

        cursor.execute(
            "SET LOCAL statement_timeout = 5000"
        )

        cursor.execute(
            """
            SELECT codebook_private.consume_ai_quota(
                CAST(%s AS UUID)
            )
            """,
            (verified_id,)
        )

        result = cursor.fetchone()

        allowed = bool(result and result[0])

        connection.commit()

    except Exception as error:

        logger.warning(
            "Quota database error: %s",
            type(error).__name__
        )

        raise HTTPException(
            status_code=503,
            detail="Usage service temporarily unavailable."
        )

    finally:

        if connection is not None:
            try:
                connection.close()
            except Exception:
                pass

    if not allowed:

        raise HTTPException(
            status_code=429,
            detail="AI usage limit reached."
        )

    return True