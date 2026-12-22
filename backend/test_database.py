import unittest
import tempfile
import sqlite3

from pathlib import Path
from unittest.mock import patch

import database

from database_schema import (
    initialize_database,
    TABLES
)


class DatabaseTests(unittest.TestCase):

    def setUp(self):

        self.temp_dir = tempfile.TemporaryDirectory()

        self.addCleanup(self.temp_dir.cleanup)

        self.test_path = (
            Path(self.temp_dir.name) / "test.db"
        )

        patcher = patch.object(
            database,
            "DATABASE_PATH",
            self.test_path
        )

        patcher.start()

        self.addCleanup(patcher.stop)

        initialize_database()


    def test_database_creation(self):

        self.assertTrue(self.test_path.exists())


    def test_all_tables(self):

        with database.database_session() as connection:

            rows = connection.execute("""
                SELECT name
                FROM sqlite_master
                WHERE type = 'table'
            """).fetchall()

            names = {row["name"] for row in rows}

            for table in TABLES:

                self.assertIn(table, names)


    def test_default_profile(self):

        with database.database_session() as connection:

            profile = connection.execute("""
                SELECT id, display_name
                FROM profiles
                WHERE id = ?
            """, ("local-user",)).fetchone()

            self.assertIsNotNone(profile)

            self.assertEqual(
                profile["display_name"],
                "Developer"
            )


    def test_database_integrity(self):

        result = database.check_database()

        self.assertEqual(result["status"], "ok")


    def test_reinitialization(self):

        initialize_database()

        with database.database_session() as connection:

            count = connection.execute("""
                SELECT COUNT(*)
                FROM profiles
            """).fetchone()[0]

            self.assertEqual(count, 1)


    def test_foreign_key_protection(self):

        with self.assertRaises(sqlite3.IntegrityError):

            with database.database_session() as connection:

                connection.execute("""
                    INSERT INTO notes (
                        id,
                        profile_id,
                        data
                    )
                    VALUES (?, ?, ?)
                """, (
                    "test-note",
                    "missing-profile",
                    "{}"
                ))


    def test_transaction_rollback(self):

        with self.assertRaises(RuntimeError):

            with database.database_session() as connection:

                connection.execute("""
                    INSERT INTO notes (
                        id,
                        profile_id,
                        data
                    )
                    VALUES (?, ?, ?)
                """, (
                    "rollback-note",
                    "local-user",
                    "{}"
                ))

                raise RuntimeError("Test rollback")

        with database.database_session() as connection:

            row = connection.execute("""
                SELECT id FROM notes
                WHERE id = ?
            """, ("rollback-note",)).fetchone()

            self.assertIsNone(row)


if __name__ == "__main__":

    unittest.main(verbosity=2)