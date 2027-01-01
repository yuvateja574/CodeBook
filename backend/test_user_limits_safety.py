import unittest

from unittest.mock import Mock, patch
from fastapi import HTTPException
from user_limits import consume_user_quota

USER_ID = "12345678-1234-1234-1234-123456789abc"


class QuotaSafetyTests(unittest.TestCase):

    def test_quota_allowed(self):
        connection = Mock()
        connection.cursor.return_value.fetchone.return_value = (True,)

        with patch(
            "user_limits.get_database_connection",
            return_value=connection
        ):
            self.assertTrue(consume_user_quota(USER_ID))

        connection.commit.assert_called_once()
        connection.close.assert_called_once()

    def test_quota_exhausted(self):
        connection = Mock()
        connection.cursor.return_value.fetchone.return_value = (False,)

        with patch(
            "user_limits.get_database_connection",
            return_value=connection
        ):
            with self.assertRaises(HTTPException) as result:
                consume_user_quota(USER_ID)

        self.assertEqual(result.exception.status_code, 429)
        connection.close.assert_called_once()

    def test_database_failure(self):
        with patch(
            "user_limits.get_database_connection",
            side_effect=RuntimeError("Test failure")
        ):
            with self.assertRaises(HTTPException) as result:
                consume_user_quota(USER_ID)

        self.assertEqual(result.exception.status_code, 503)

    def test_invalid_identity(self):
        with patch("user_limits.get_database_connection") as connect:
            with self.assertRaises(HTTPException) as result:
                consume_user_quota("invalid-id")

        self.assertEqual(result.exception.status_code, 401)
        connect.assert_not_called()


if __name__ == "__main__":
    unittest.main(verbosity=2)
