import json
import uuid

from datetime import datetime, timezone

from database import database_session
from database_schema import TABLES


LOCAL_PROFILE_ID = "local-user"

ALLOWED_TABLES = frozenset(
    table for table in TABLES
    if table != "profiles"
)

MAX_RECORD_SIZE = 2_000_000


def current_time():

    return datetime.now(timezone.utc).isoformat()


def validate_table(table):

    if table not in ALLOWED_TABLES:

        raise ValueError("Invalid database table.")

    return table


def validate_id(record_id):

    if (
        not isinstance(record_id, str)
        or not record_id.strip()
        or len(record_id) > 200
    ):

        raise ValueError("Invalid record ID.")

    return record_id


def encode_data(data):

    if not isinstance(data, dict):

        raise ValueError("Record must be an object.")

    encoded = json.dumps(
        data,
        ensure_ascii=False,
        allow_nan=False
    )

    if len(encoded.encode("utf-8")) > MAX_RECORD_SIZE:

        raise ValueError("Record is too large.")

    return encoded


def decode_record(row):

    if row is None:

        return None

    return {
        "id": row["id"],
        "profile_id": row["profile_id"],
        "data": json.loads(row["data"]),
        "created_at": row["created_at"],
        "updated_at": row["updated_at"]
    }


# CREATE RECORD

def create_record(table, data, record_id=None):

    table = validate_table(table)

    record_id = validate_id(
        record_id if record_id is not None
        else str(uuid.uuid4())
    )

    encoded = encode_data(data)

    now = current_time()

    with database_session() as connection:

        connection.execute(f"""
            INSERT INTO {table} (
                id,
                profile_id,
                data,
                created_at,
                updated_at
            )

            VALUES (?, ?, ?, ?, ?)
        """, (
            record_id,
            LOCAL_PROFILE_ID,
            encoded,
            now,
            now
        ))

        row = connection.execute(f"""
            SELECT * FROM {table}
            WHERE id = ? AND profile_id = ?
        """, (
            record_id,
            LOCAL_PROFILE_ID
        )).fetchone()

        return decode_record(row)


# READ SINGLE RECORD

def get_record(table, record_id):

    table = validate_table(table)

    record_id = validate_id(record_id)

    with database_session() as connection:

        row = connection.execute(f"""
            SELECT * FROM {table}

            WHERE id = ?
            AND profile_id = ?
        """, (
            record_id,
            LOCAL_PROFILE_ID
        )).fetchone()

        return decode_record(row)


# READ ALL RECORDS WITH PAGINATION

def get_records(table, limit=100, offset=0):

    table = validate_table(table)

    limit = max(1, min(int(limit), 500))

    offset = max(0, int(offset))

    with database_session() as connection:

        rows = connection.execute(f"""
            SELECT * FROM {table}

            WHERE profile_id = ?

            ORDER BY updated_at DESC, id ASC

            LIMIT ? OFFSET ?
        """, (
            LOCAL_PROFILE_ID,
            limit,
            offset
        )).fetchall()

        return [
            decode_record(row)
            for row in rows
        ]


# UPDATE RECORD

def update_record(table, record_id, changes):

    table = validate_table(table)

    record_id = validate_id(record_id)

    if not isinstance(changes, dict):

        raise ValueError("Changes must be an object.")

    with database_session() as connection:

        connection.execute("BEGIN IMMEDIATE")

        row = connection.execute(f"""
            SELECT * FROM {table}

            WHERE id = ?
            AND profile_id = ?
        """, (
            record_id,
            LOCAL_PROFILE_ID
        )).fetchone()

        if row is None:

            return None

        existing = json.loads(row["data"])

        updated = {
            **existing,
            **changes
        }

        encoded = encode_data(updated)

        connection.execute(f"""
            UPDATE {table}

            SET data = ?,
                updated_at = ?

            WHERE id = ?
            AND profile_id = ?
        """, (
            encoded,
            current_time(),
            record_id,
            LOCAL_PROFILE_ID
        ))

        row = connection.execute(f"""
            SELECT * FROM {table}

            WHERE id = ?
            AND profile_id = ?
        """, (
            record_id,
            LOCAL_PROFILE_ID
        )).fetchone()

        return decode_record(row)


# INSERT OR REPLACE RECORD CONTENT

def upsert_record(table, record_id, data):

    table = validate_table(table)

    record_id = validate_id(record_id)

    encoded = encode_data(data)

    now = current_time()

    with database_session() as connection:

        connection.execute(f"""
            INSERT INTO {table} (
                id,
                profile_id,
                data,
                created_at,
                updated_at
            )

            VALUES (?, ?, ?, ?, ?)

            ON CONFLICT(profile_id, id)

            DO UPDATE SET
                data = excluded.data,
                updated_at = excluded.updated_at
        """, (
            record_id,
            LOCAL_PROFILE_ID,
            encoded,
            now,
            now
        ))

        row = connection.execute(f"""
            SELECT * FROM {table}

            WHERE id = ?
            AND profile_id = ?
        """, (
            record_id,
            LOCAL_PROFILE_ID
        )).fetchone()

        return decode_record(row)


# DELETE SINGLE RECORD

def delete_record(table, record_id):

    table = validate_table(table)

    record_id = validate_id(record_id)

    with database_session() as connection:

        cursor = connection.execute(f"""
            DELETE FROM {table}

            WHERE id = ?
            AND profile_id = ?
        """, (
            record_id,
            LOCAL_PROFILE_ID
        ))

        return cursor.rowcount > 0


# COUNT RECORDS

def count_records(table):

    table = validate_table(table)

    with database_session() as connection:

        result = connection.execute(f"""
            SELECT COUNT(*)

            FROM {table}

            WHERE profile_id = ?
        """, (
            LOCAL_PROFILE_ID,
        )).fetchone()

        return result[0]


# DATABASE STATISTICS

def get_database_statistics():

    statistics = {}

    with database_session() as connection:

        connection.execute("BEGIN")

        for table in sorted(ALLOWED_TABLES):

            count = connection.execute(f"""
                SELECT COUNT(*)

                FROM {table}

                WHERE profile_id = ?
            """, (
                LOCAL_PROFILE_ID,
            )).fetchone()[0]

            statistics[table] = count

    return {
        "profile_id": LOCAL_PROFILE_ID,
        "tables": statistics,
        "total_records": sum(statistics.values())
    }


# GET USER PROFILE

def get_profile():

    with database_session() as connection:

        row = connection.execute("""
            SELECT * FROM profiles
            WHERE id = ?
        """, (
            LOCAL_PROFILE_ID,
        )).fetchone()

        if row is None:

            return None

        return {
            "id": row["id"],
            "display_name": row["display_name"],
            "data": json.loads(row["data"]),
            "created_at": row["created_at"],
            "updated_at": row["updated_at"]
        }


# SAVE USER PROFILE

def save_profile(data):

    if not isinstance(data, dict):

        raise ValueError("Invalid profile data.")

    name = data.get("name", "Developer")

    if not isinstance(name, str):

        raise ValueError("Invalid display name.")

    name = name.strip()[:50] or "Developer"

    normalized = {
        **data,
        "name": name
    }

    encoded = encode_data(normalized)

    now = current_time()

    with database_session() as connection:

        connection.execute("""
            INSERT INTO profiles (
                id,
                display_name,
                data,
                created_at,
                updated_at
            )

            VALUES (?, ?, ?, ?, ?)

            ON CONFLICT(id)

            DO UPDATE SET
                display_name = excluded.display_name,
                data = excluded.data,
                updated_at = excluded.updated_at
        """, (
            LOCAL_PROFILE_ID,
            name,
            encoded,
            now,
            now
        ))

    return get_profile()