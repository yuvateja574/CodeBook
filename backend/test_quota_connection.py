from uuid import UUID
from user_limits import get_database_connection


def test_quota():

    test_user = str(
        UUID(input("Enter registered user UID: ").strip())
    )

    connection = get_database_connection()

    try:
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
            (test_user,)
        )

        result = cursor.fetchone()

        print("Quota function result:", result[0])

        assert result[0] is True, "Quota request rejected"

        print("QUOTA FUNCTION TEST PASSED")

    finally:
        connection.rollback()
        connection.close()

        print("Test transaction rolled back")


if __name__ == "__main__":
    test_quota()