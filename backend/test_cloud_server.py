import pytest

from fastapi.testclient import TestClient

import cloud_server

from cloud_limits import limiter


TEST_TOKEN = "local-test-token-" + "x" * 40

HEADERS = {
    "Authorization": f"Bearer {TEST_TOKEN}"
}


@pytest.fixture(autouse=True)
def setup_tests(monkeypatch):

    monkeypatch.setenv(
        "CODEBOOK_CLOUD_TOKEN",
        TEST_TOKEN
    )

    monkeypatch.setattr(
        cloud_server,
        "API_KEY",
        "mock-api-key"
    )

    with limiter.lock:
        limiter.requests.clear()
        limiter.daily_requests.clear()

    def mock_ask_ai(**kwargs):

        return {
            "success": True,
            "response": "Python is a programming language.",
            "model": "test-model",
            "response_time": 0.01
        }

    def mock_stream_ai(**kwargs):

        yield "Python is "
        yield "a programming language."

    monkeypatch.setattr(
        cloud_server,
        "ask_ai",
        mock_ask_ai
    )

    monkeypatch.setattr(
        cloud_server,
        "stream_ai",
        mock_stream_ai
    )


client = TestClient(cloud_server.app)


# TEST 1: Home endpoint

def test_home():

    response = client.get("/")

    assert response.status_code == 200


# TEST 2: Health endpoint

def test_health():

    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "online"


# TEST 3: Missing authentication

def test_missing_token():

    response = client.post(
        "/chat",
        json={"message": "What is Python?"}
    )

    assert response.status_code == 401


# TEST 4: Invalid authentication

def test_invalid_token():

    response = client.post(
        "/chat",
        headers={
            "Authorization": "Bearer invalid-token"
        },
        json={"message": "What is Python?"}
    )

    assert response.status_code == 401


# TEST 5: Valid AI request

def test_valid_chat():

    response = client.post(
        "/chat",
        headers=HEADERS,
        json={"message": "What is Python?"}
    )

    assert response.status_code == 200
    assert response.json()["success"] is True


# TEST 6: Empty message

def test_empty_message():

    response = client.post(
        "/chat",
        headers=HEADERS,
        json={"message": ""}
    )

    assert response.status_code == 422


# TEST 7: Invalid AI mode

def test_invalid_mode():

    response = client.post(
        "/chat",
        headers=HEADERS,
        json={
            "message": "Hello",
            "mode": "invalid"
        }
    )

    assert response.status_code == 422


# TEST 8: Oversized message

def test_long_message():

    response = client.post(
        "/chat",
        headers=HEADERS,
        json={"message": "x" * 20001}
    )

    assert response.status_code == 422


# TEST 9: Request body limit

def test_large_body():

    response = client.post(
        "/chat",
        headers=HEADERS,
        json={"message": "x" * 600000}
    )

    assert response.status_code == 413


# TEST 10: Rate limiting

def test_rate_limit():

    for _ in range(5):

        response = client.post(
            "/chat",
            headers=HEADERS,
            json={"message": "Hello"}
        )

        assert response.status_code == 200

    response = client.post(
        "/chat",
        headers=HEADERS,
        json={"message": "Hello"}
    )

    assert response.status_code == 429


# TEST 11: Streaming response

def test_streaming():

    import json

    response = client.post(
        "/chat/stream",
        headers=HEADERS,
        json={"message": "Explain Python"}
    )

    assert response.status_code == 200

    events = [
        json.loads(line)
        for line in response.text.splitlines()
        if line.strip()
    ]

    assert events[0]["type"] == "start"
    assert events[-1]["type"] == "done"

    chunks = [
        event["content"]
        for event in events
        if event["type"] == "chunk"
    ]

    assert "".join(chunks) == (
        "Python is a programming language."
    )

    assert not any(
        event["type"] == "error"
        for event in events
    )


# TEST 12: Streaming authentication

def test_streaming_unauthorized():

    response = client.post(
        "/chat/stream",
        json={"message": "Explain Python"}
    )

    assert response.status_code == 401


# TEST 13: Desktop database isolation

def test_database_not_exposed():

    response = client.get(
        "/database/health",
        headers=HEADERS
    )

    assert response.status_code == 404


# TEST 14: Missing API configuration

def test_missing_api_key(monkeypatch):

    monkeypatch.setattr(
        cloud_server,
        "API_KEY",
        None
    )

    response = client.post(
        "/chat",
        headers=HEADERS,
        json={"message": "Hello"}
    )

    assert response.status_code == 503