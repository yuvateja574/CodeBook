import unittest
import tempfile
import sqlite3

from pathlib import Path
from unittest.mock import patch

import database

from database_schema import initialize_database

from database_crud import (
    ALLOWED_TABLES,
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


class CRUDTests(unittest.TestCase):

    def setUp(self):

        temp_dir = tempfile.TemporaryDirectory()

        self.addCleanup(temp_dir.cleanup)

        path = Path(temp_dir.name) / "test.db"

        patcher = patch.object(
            database,
            "DATABASE_PATH",
            path
        )

        patcher.start()

        self.addCleanup(patcher.stop)

        initialize_database()


    def test_create(self):

        record = create_record(
            "notes",
            {
                "title": "Python Functions",
                "content": "Function explanation"
            }
        )

        self.assertIsNotNone(record["id"])

        self.assertEqual(
            record["data"]["title"],
            "Python Functions"
        )


    def test_read(self):

        record = create_record(
            "notes",
            {"title": "Java"}
        )

        result = get_record(
            "notes",
            record["id"]
        )

        self.assertEqual(
            result["data"]["title"],
            "Java"
        )


    def test_update(self):

        record = create_record(
            "notes",
            {
                "title": "Old Title",
                "content": "Keep this content"
            }
        )

        result = update_record(
            "notes",
            record["id"],
            {"title": "New Title"}
        )

        self.assertEqual(
            result["data"]["title"],
            "New Title"
        )

        self.assertEqual(
            result["data"]["content"],
            "Keep this content"
        )


    def test_delete(self):

        record = create_record(
            "notes",
            {"title": "Temporary Note"}
        )

        deleted = delete_record(
            "notes",
            record["id"]
        )

        self.assertTrue(deleted)

        self.assertIsNone(
            get_record("notes", record["id"])
        )


    def test_list_and_pagination(self):

        for number in range(10):

            create_record(
                "notes",
                {"title": f"Note {number}"}
            )

        first = get_records("notes", 5, 0)

        second = get_records("notes", 5, 5)

        self.assertEqual(len(first), 5)

        self.assertEqual(len(second), 5)

        self.assertFalse(
            {item["id"] for item in first}
            &
            {item["id"] for item in second}
        )


    def test_count(self):

        create_record(
            "bookmarks",
            {"lessonId": "python-1"}
        )

        self.assertEqual(
            count_records("bookmarks"),
            1
        )


    def test_upsert(self):

        original = upsert_record(
            "notes",
            "note-1",
            {"title": "First Version"}
        )

        updated = upsert_record(
            "notes",
            "note-1",
            {"title": "Second Version"}
        )

        self.assertEqual(
            updated["data"]["title"],
            "Second Version"
        )

        self.assertEqual(
            original["created_at"],
            updated["created_at"]
        )

        self.assertEqual(
            count_records("notes"),
            1
        )


    def test_profile(self):

        save_profile({
            "name": "Test Developer",
            "skillLevel": "Intermediate",
            "dailyTarget": 60
        })

        profile = get_profile()

        self.assertEqual(
            profile["display_name"],
            "Test Developer"
        )

        self.assertEqual(
            profile["data"]["dailyTarget"],
            60
        )


    def test_invalid_table(self):

        with self.assertRaises(ValueError):

            get_records("unknown_table")


    def test_duplicate_id(self):

        create_record(
            "notes",
            {"title": "First"},
            "duplicate-id"
        )

        with self.assertRaises(
            sqlite3.IntegrityError
        ):

            create_record(
                "notes",
                {"title": "Second"},
                "duplicate-id"
            )


    def test_missing_record(self):

        self.assertIsNone(
            get_record("notes", "missing")
        )

        self.assertIsNone(
            update_record(
                "notes",
                "missing",
                {"title": "Test"}
            )
        )

        self.assertFalse(
            delete_record("notes", "missing")
        )


    def test_all_learning_tables(self):

        for table in ALLOWED_TABLES:

            with self.subTest(table=table):

                record = create_record(
                    table,
                    {"test": True}
                )

                self.assertIsNotNone(
                    get_record(table, record["id"])
                )

                self.assertEqual(
                    count_records(table),
                    1
                )

                self.assertTrue(
                    delete_record(
                        table,
                        record["id"]
                    )
                )


    def test_statistics(self):

        create_record(
            "notes",
            {"title": "Test"}
        )

        create_record(
            "bookmarks",
            {"lessonId": "python-1"}
        )

        statistics = get_database_statistics()

        self.assertEqual(
            statistics["total_records"],
            2
        )


if __name__ == "__main__":

    unittest.main(verbosity=2)