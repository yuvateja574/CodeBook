
import os
import secrets

from fastapi.testclient import TestClient

# Temporary token for independent API testing
token = secrets.token_hex(32)

os.environ["CODEBOOK_SESSION_TOKEN"] = token

from ai_server import app

client = TestClient(app)

headers = {
    "X-CodeBook-Token": token
}

payload = {
    "message": "What is a variable in Python?",
    "mode": "explain",
    "subject": "Python",
    "history": []
}

print("\nChecking backend health...")

health = client.get("/health")

print(health.json())

assert health.status_code == 200

print("\nChecking authentication...")

unauthorized = client.post(
    "/chat",
    json=payload
)

assert unauthorized.status_code == 401

print("Unauthorized requests correctly blocked.")

print("\nTesting authenticated AI request...")

response = client.post(
    "/chat",
    json=payload,
    headers=headers
)

assert response.status_code == 200, response.text

data = response.json()

print("\nCodeBook AI:")
print(data["response"])

print(
    "\nResponse time:",
    data["response_time"],
    "seconds"
)

print("\nAll API tests passed.")
