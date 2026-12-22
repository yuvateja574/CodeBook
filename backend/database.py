import os
import sqlite3

from pathlib import Path
from contextlib import contextmanager


# Database location
DATA_DIR = (
    Path(os.environ.get("LOCALAPPDATA") or Path.home())
    / "CodeBook"
    / "data"
)

DATA_DIR.mkdir(parents=True, exist_ok=True)

DATABASE_PATH = DATA_DIR / "codebook.db"


def get_connection():

    connection = sqlite3.connect(
        DATABASE_PATH,
        timeout=10
    )

    connection.row_factory = sqlite3.Row

    connection.execute("PRAGMA foreign_keys = ON")
    connection.execute("PRAGMA busy_timeout = 10000")

    return connection


@contextmanager
def database_session():

    connection = get_connection()

    try:

        yield connection

        connection.commit()

    except Exception:

        connection.rollback()

        raise

    finally:

        connection.close()


def check_database():

    with database_session() as connection:

        result = connection.execute(
            "PRAGMA integrity_check"
        ).fetchone()

        return {
            "status": result[0],
            "database": str(DATABASE_PATH),
            "sqlite_version": sqlite3.sqlite_version
        }