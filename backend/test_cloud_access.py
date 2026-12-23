import os
from uuid import uuid4

os.environ["CODEBOOK_CLOUD_AI_ENABLED"] = "false"

from fastapi.testclient import TestClient

import cloud_server


client = TestClient(cloud_server.app)

test_user = {"id": str(uuid4())}

payload = {
    "message": "Explain Python lists.",
    "mode": "explain",
    "subject": "Python",
    "history": []
}


def test_health():

    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["ai_enabled"] is False

    print("PASS: Health endpoint")


def test_unauthorized_chat():

    response = client.post("/chat", json=payload)

    assert response.status_code == 401

    print("PASS: Unauthorized chat blocked")


def test_unauthorized_stream():

    response = client.post(
        "/chat/stream",
        json=payload
    )

    assert response.status_code == 401

    print("PASS: Unauthorized streaming blocked")


def test_invalid_token():

    response = client.post(
        "/chat",
        json=payload,
        headers={
            "Authorization": "Bearer invalid-token"
        }
    )

    assert response.status_code == 401

    print("PASS: Invalid token rejected")


def test_disabled_ai():

    cloud_server.app.dependency_overrides[
        cloud_server.require_user
    ] = lambda: test_user

    try:

        response = client.post(
            "/chat",
            json=payload
        )

        assert response.status_code == 503

        print("PASS: Disabled AI chat blocked")

        response = client.post(
            "/chat/stream",
            json=payload
        )

        assert response.status_code == 503

        print("PASS: Disabled AI streaming blocked")

    finally:

        cloud_server.app.dependency_overrides.clear()


def test_invalid_request():

    cloud_server.app.dependency_overrides[
        cloud_server.require_user
    ] = lambda: test_user

    try:

        response = client.post(
            "/chat",
            json={
                "message": "",
                "mode": "invalid"
            }
        )

        assert response.status_code == 422

        print("PASS: Invalid request rejected")

    finally:

        cloud_server.app.dependency_overrides.clear()


def test_private_documentation():

    assert client.get("/docs").status_code == 404

    assert client.get("/redoc").status_code == 404

    assert client.get("/openapi.json").status_code == 404

    print("PASS: API documentation disabled")


if __name__ == "__main__":

    print("=" * 45)
    print("CODEBOOK CLOUD SECURITY TEST")
    print("=" * 45)

    test_health()
    test_unauthorized_chat()
    test_unauthorized_stream()
    test_invalid_token()
    test_disabled_ai()
    test_invalid_request()
    test_private_documentation()

    print("=" * 45)
    print("ALL SECURITY SMOKE TESTS PASSED")
    print("=" * 45)