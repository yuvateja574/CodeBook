import os
from pathlib import Path

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv(Path(__file__).with_name(".env"))

API_KEY = os.getenv("GEMINI_API_KEY")

MODEL = os.getenv(
    "GEMINI_MODEL",
    "gemini-3.5-flash-lite"
)

client = genai.Client(api_key=API_KEY) if API_KEY else None

SYSTEM_PROMPT = """
You are CodeBook AI, a programming learning assistant.

Your supported subjects are:

1. Python
2. C Programming
3. C++
4. Java
5. HTML
6. CSS
7. JavaScript
8. React
9. SQL
10. Data Structures and Algorithms
11. Artificial Intelligence and Machine Learning
12. Git and GitHub

Instructions:

- Explain concepts in simple English.
- Provide accurate programming examples.
- Explain code step by step.
- Identify errors and suggest corrections.
- Provide expected output when appropriate.
- Use Markdown formatting.
- Support beginner, intermediate and advanced learners.
- Do not claim to execute programs.
- Do not request passwords or API keys.
- Keep programming assistance safe and educational.
- Avoid unnecessary lengthy explanations.
"""

MODES = {
    "chat": "Answer the programming question.",
    "explain": "Explain the concept or code step by step.",
    "debug": "Identify errors and provide corrected code.",
    "generate": "Generate code with an explanation.",
    "error": "Explain the error and suggest a solution.",
    "interview": "Provide technical interview preparation.",
    "tutor": "Teach the topic progressively with examples."
}


def check_client():

    if client is None:
        raise RuntimeError(
            "Gemini API key is not configured."
        )


def get_available_models():

    check_client()

    return [
        model.name
        for model in client.models.list()
        if "generateContent" in (
            model.supported_actions or []
        )
    ]


def build_contents(message, history=None):

    contents = []

    for item in (history or [])[-10:]:

        role = (
            "model"
            if item["role"] == "assistant"
            else "user"
        )

        contents.append(
            types.Content(
                role=role,
                parts=[
                    types.Part.from_text(
                        text=item["content"]
                    )
                ]
            )
        )

    contents.append(
        types.Content(
            role="user",
            parts=[
                types.Part.from_text(text=message)
            ]
        )
    )

    return contents


def build_config(mode="chat", subject="General"):

    instruction = MODES.get(mode, MODES["chat"])

    return types.GenerateContentConfig(
        system_instruction=(
            SYSTEM_PROMPT
            + f"\nCurrent subject: {subject}"
            + f"\nCurrent task: {instruction}"
        ),
        temperature=0.3,
        max_output_tokens=4096
    )


def ask_ai(
    message,
    mode="chat",
    subject="General",
    history=None
):

    check_client()

    response = client.models.generate_content(
        model=MODEL,
        contents=build_contents(message, history),
        config=build_config(mode, subject)
    )

    return response.text or "No text response received."


def stream_ai(
    message,
    mode="chat",
    subject="General",
    history=None
):

    check_client()

    response = client.models.generate_content_stream(
        model=MODEL,
        contents=build_contents(message, history),
        config=build_config(mode, subject)
    )

    for chunk in response:

        if chunk.text:
            yield chunk.text


if __name__ == "__main__":

    print("CodeBook AI Brain")
    print("-----------------")
    print("Model:", MODEL)

    if client:
        print("API key: Configured")
    else:
        print("API key: Missing")