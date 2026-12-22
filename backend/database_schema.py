from database import database_session


SCHEMA_VERSION = 1


TABLES = [
    "profiles",
    "notes",
    "bookmarks",
    "lesson_progress",
    "quiz_history",
    "ai_conversations",
    "tutor_sessions",
    "code_reviews",
    "roadmaps",
    "challenges",
    "search_history",
    "preferences"
]


def initialize_database():

    with database_session() as connection:

        version = connection.execute(
            "PRAGMA user_version"
        ).fetchone()[0]

        if version > SCHEMA_VERSION:

            raise RuntimeError(
                "Database version is newer than supported."
            )

        connection.execute("BEGIN IMMEDIATE")

        connection.execute("""
            CREATE TABLE IF NOT EXISTS profiles (

                id TEXT PRIMARY KEY,

                display_name TEXT NOT NULL,

                data TEXT NOT NULL
                    CHECK(json_valid(data)),

                created_at TEXT NOT NULL
                    DEFAULT CURRENT_TIMESTAMP,

                updated_at TEXT NOT NULL
                    DEFAULT CURRENT_TIMESTAMP

            )
        """)

        for table in TABLES:

            if table == "profiles":
                continue

            connection.execute(f"""
                CREATE TABLE IF NOT EXISTS {table} (

                    id TEXT NOT NULL,

                    profile_id TEXT NOT NULL,

                    data TEXT NOT NULL
                        CHECK(json_valid(data)),

                    created_at TEXT NOT NULL
                        DEFAULT CURRENT_TIMESTAMP,

                    updated_at TEXT NOT NULL
                        DEFAULT CURRENT_TIMESTAMP,

                    PRIMARY KEY (profile_id, id),

                    FOREIGN KEY (profile_id)
                        REFERENCES profiles(id)
                        ON DELETE CASCADE

                )
            """)

            connection.execute(f"""
                CREATE INDEX IF NOT EXISTS
                    idx_{table}_updated

                ON {table} (
                    profile_id,
                    updated_at
                )
            """)

        connection.execute("""
            INSERT OR IGNORE INTO profiles (
                id,
                display_name,
                data
            )

            VALUES (?, ?, ?)
        """, (
            "local-user",
            "Developer",
            "{}"
        ))

        connection.execute(
            f"PRAGMA user_version = {SCHEMA_VERSION}"
        )

    return {
        "status": "success",
        "schema_version": SCHEMA_VERSION,
        "tables": len(TABLES)
    }


if __name__ == "__main__":

    result = initialize_database()

    print("Database initialized successfully.")

    print(result)