import unittest
import tempfile

from pathlib import Path
from unittest.mock import patch

from fastapi import FastAPI
from fastapi.testclient import TestClient

import database

from database_schema import initialize_database
from database_routes import router


class DatabaseAPITests(unittest.TestCase):

    def setUp(self):

        directory = tempfile.TemporaryDirectory()

        self.addCleanup(directory.cleanup)

        database_patch = patch.object(
            database,
            "DATABASE_PATH",
            Path(directory.name) / "test.db"
        )

        database_patch.start()

        self.addCleanup(database_patch.stop)

        token_patch = patch.dict(
            "os.environ",
            {
                "CODEBOOK_SESSION_TOKEN":
                    "temporary-test-token"
            }
        )

        token_patch.start()

        self.addCleanup(token_patch.stop)

        initialize_database()

        app = FastAPI()

        app.include_router(router)

        self.client = TestClient(app)

        self.addCleanup(self.client.close)

        self.headers = {
            "X-CodeBook-Token":
                "temporary-test-token"
        }


    def test_unauthorized(self):

        response = self.client.get(
            "/database/statistics"
        )

        self.assertEqual(response.status_code, 401)


    def test_invalid_token(self):

        response = self.client.get(
            "/database/statistics",
            headers={
                "X-CodeBook-Token": "invalid"
            }
        )

        self.assertEqual(response.status_code, 401)


    def test_health(self):

        response = self.client.get(
            "/database/health",
            headers=self.headers
        )

        self.assertEqual(response.status_code, 200)

        self.assertEqual(
            response.json()["status"],
            "ok"
        )


    def test_statistics(self):

        response = self.client.get(
            "/database/statistics",
            headers=self.headers
        )

        self.assertEqual(response.status_code, 200)

        self.assertEqual(
            response.json()["total_records"],
            0
        )


    def test_profile(self):

        response = self.client.put(
            "/database/profile",
            headers=self.headers,
            json={
                "data": {
                    "name": "Test Developer"
                }
            }
        )

        self.assertEqual(response.status_code, 200)

        response = self.client.get(
            "/database/profile",
            headers=self.headers
        )

        self.assertEqual(
            response.json()["display_name"],
            "Test Developer"
        )


    def test_complete_crud(self):

        response = self.client.post(
            "/database/records/notes",
            headers=self.headers,
            json={
                "data": {
                    "title": "Python",
                    "content": "Functions"
                }
            }
        )

        self.assertEqual(response.status_code, 201)

        record_id = response.json()["id"]

        url = f"/database/records/notes/{record_id}"

        response = self.client.get(
            url,
            headers=self.headers
        )

        self.assertEqual(response.status_code, 200)

        response = self.client.patch(
            url,
            headers=self.headers,
            json={
                "data": {
                    "title": "Advanced Python"
                }
            }
        )

        self.assertEqual(response.status_code, 200)

        self.assertEqual(
            response.json()["data"]["title"],
            "Advanced Python"
        )

        response = self.client.delete(
            url,
            headers=self.headers
        )

        self.assertEqual(response.status_code, 200)

        response = self.client.get(
            url,
            headers=self.headers
        )

        self.assertEqual(response.status_code, 404)


    def test_invalid_table(self):

        response = self.client.get(
            "/database/records/invalid_table",
            headers=self.headers
        )

        self.assertEqual(response.status_code, 400)


    def test_list_records(self):

        self.client.post(
            "/database/records/bookmarks",
            headers=self.headers,
            json={
                "data": {
                    "lessonId": "python-1"
                }
            }
        )

        response = self.client.get(
            "/database/records/bookmarks",
            headers=self.headers
        )

        self.assertEqual(response.status_code, 200)

        self.assertEqual(
            response.json()["total"],
            1
        )


if __name__ == "__main__":

    unittest.main(verbosity=2)