import sqlite3
import secrets
import os

from fastapi import (
    APIRouter,
    HTTPException,
    Query,
    Header,
    Depends
)

from pydantic import BaseModel, Field
from typing import Any

from database import check_database

from database_schema import initialize_database

from database_crud import (
    create_record,
    get_record,
    get_records,
    update_record,
    upsert_record,
    delete_record,
    count_records,
    get_database_statistics,
    get_profile,
    save_profile
)


# Require the existing local session token.

def verify_database_token(
    x_codebook_token: str | None = Header(default=None)
):

    expected = os.environ.get(
        "CODEBOOK_SESSION_TOKEN", ""
    )

    if not expected:

        raise HTTPException(
            status_code=503,
            detail="Database authentication unavailable."
        )

    if not x_codebook_token or not secrets.compare_digest(
        x_codebook_token.encode("utf-8"),
        expected.encode("utf-8")
    ):

        raise HTTPException(
            status_code=401,
            detail="Unauthorized request."
        )


router = APIRouter(
    prefix="/database",
    tags=["Database"],
    dependencies=[Depends(verify_database_token)]
)


class RecordRequest(BaseModel):

    id: str | None = Field(
        default=None,
        min_length=1,
        max_length=200
    )

    data: dict[str, Any]


class UpdateRequest(BaseModel):

    data: dict[str, Any]


def execute_operation(operation, *args):

    try:

        return operation(*args)

    except (ValueError, TypeError):

        raise HTTPException(
            status_code=400,
            detail="Invalid database request."
        )

    except sqlite3.IntegrityError:

        raise HTTPException(
            status_code=409,
            detail="Database record conflict."
        )

    except sqlite3.Error:

        raise HTTPException(
            status_code=503,
            detail="Database temporarily unavailable."
        )


# DATABASE HEALTH

@router.get("/health")
def database_health():

    result = execute_operation(check_database)

    return {
        "status": result["status"],
        "sqlite_version": result["sqlite_version"]
    }


# DATABASE STATISTICS

@router.get("/statistics")
def database_statistics():

    return execute_operation(
        get_database_statistics
    )


# GET PROFILE

@router.get("/profile")
def read_profile():

    profile = execute_operation(get_profile)

    if profile is None:

        raise HTTPException(
            status_code=404,
            detail="Profile not found."
        )

    return profile


# SAVE PROFILE

@router.put("/profile")
def write_profile(request: UpdateRequest):

    return execute_operation(
        save_profile,
        request.data
    )


# LIST RECORDS

@router.get("/records/{table}")
def list_records(
    table: str,
    limit: int = Query(default=20, ge=1, le=50),
    offset: int = Query(default=0, ge=0)
):

    records = execute_operation(
        get_records,
        table,
        limit,
        offset
    )

    total = execute_operation(
        count_records,
        table
    )

    return {
        "records": records,
        "total": total,
        "limit": limit,
        "offset": offset
    }


# GET ONE RECORD

@router.get("/records/{table}/{record_id}")
def read_record(table: str, record_id: str):

    record = execute_operation(
        get_record,
        table,
        record_id
    )

    if record is None:

        raise HTTPException(
            status_code=404,
            detail="Record not found."
        )

    return record


# CREATE RECORD

@router.post("/records/{table}", status_code=201)
def insert_record(
    table: str,
    request: RecordRequest
):

    return execute_operation(
        create_record,
        table,
        request.data,
        request.id
    )


# INSERT OR REPLACE RECORD

@router.put("/records/{table}/{record_id}")
def replace_record(
    table: str,
    record_id: str,
    request: UpdateRequest
):

    return execute_operation(
        upsert_record,
        table,
        record_id,
        request.data
    )


# UPDATE RECORD

@router.patch("/records/{table}/{record_id}")
def modify_record(
    table: str,
    record_id: str,
    request: UpdateRequest
):

    record = execute_operation(
        update_record,
        table,
        record_id,
        request.data
    )

    if record is None:

        raise HTTPException(
            status_code=404,
            detail="Record not found."
        )

    return record


# DELETE RECORD

@router.delete("/records/{table}/{record_id}")
def remove_record(table: str, record_id: str):

    deleted = execute_operation(
        delete_record,
        table,
        record_id
    )

    if not deleted:

        raise HTTPException(
            status_code=404,
            detail="Record not found."
        )

    return {
        "success": True,
        "id": record_id
    }