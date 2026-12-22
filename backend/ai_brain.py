
import os
import time
import logging

from pathlib import Path

from dotenv import load_dotenv
from google import genai
from google.genai import types


BASE_DIR = Path(__file__).resolve().parent

load_dotenv(BASE_DIR / ".env")

API_KEY = os.getenv("GEMINI_API_KEY")

MODEL = os.getenv(
    "GEMINI_MODEL",
    "gemini-3.5-flash-lite"
)

logger = logging.getLogger("codebook.ai")

MAX_ATTEMPTS = 3

RETRY_DELAY = 1.5

RETRYABLE_STATUS_CODES = {
    408,
    429,
    500,
    502,
    503,
    504
}

client = genai.Client(
    api_key=API_KEY,
    http_options=types.HttpOptions(
        timeout=30000
    )
) if API_KEY else None


MODES = {
    "chat": "Answer programming questions clearly.",
    "explain": "Explain concepts using simple examples.",
    "generate": "Generate clean code with explanations.",
    "debug": "Identify bugs and explain corrected code.",
    "error": "Explain errors and provide solutions.",
    "interview": "Provide interview questions and answers.",
    "tutor": "Teach programming step by step."
}


# Extract API status without exposing secrets

def get_error_status(error):

    for attribute in ("code", "status_code"):

        value = getattr(error, attribute, None)

        try:

            code = int(value)

            if 100 <= code <= 599:
                return code

        except (TypeError, ValueError):
            pass

    response = getattr(error, "response", None)

    if response is not None:

        value = getattr(response, "status_code", None)

        try:
            return int(value)
        except (TypeError, ValueError):
            pass

    return None


# Identify temporary failures

def is_retryable(error):

    status = get_error_status(error)

    if status is not None:
        return status in RETRYABLE_STATUS_CODES

    return isinstance(
        error,
        (TimeoutError, ConnectionError)
    ) or type(error).__name__ in {
        "ConnectError",
        "ConnectTimeout",
        "ReadTimeout",
        "WriteTimeout",
        "PoolTimeout",
        "RemoteProtocolError"
    }


# Safe error messages for frontend

def get_safe_error_message(error):

    status = get_error_status(error)

    if not API_KEY:
        return "Gemini API key is not configured."

    if status in (401, 403):
        return "Gemini authentication or permission failed."

    if status == 429:
        return "Gemini rate limit or quota reached. Try again later."

    if status == 404:
        return "The configured Gemini model is unavailable."

    if status == 400:
        return "Gemini rejected the AI request."

    if status in (500, 502, 503, 504):
        return "Gemini is temporarily unavailable. Try again later."

    if status == 408 or is_retryable(error):
        return "AI connection timed out or was interrupted."

    return "Unable to generate AI response."


# Log retry information

def wait_before_retry(error, attempt):

    delay = RETRY_DELAY * (2 ** (attempt - 1))

    logger.warning(
        "AI attempt %s/%s failed: %s, status=%s. "
        "Retrying in %.1f seconds.",
        attempt,
        MAX_ATTEMPTS,
        type(error).__name__,
        get_error_status(error),
        delay
    )

    time.sleep(delay)


# AI configuration

def create_config(mode, subject):

    instruction = f"""
You are CodeBook AI, a programming learning assistant.

Subject: {subject}

Task: {MODES.get(mode, MODES["chat"])}

Guidelines:
- Use simple and understandable English.
- Provide accurate programming explanations.
- Use Markdown formatting.
- Include code examples when useful.
- Explain code step by step.
- Do not invent facts or execution results.
"""

    return types.GenerateContentConfig(
        system_instruction=instruction,
        temperature=0.3,
        max_output_tokens=4096
    )


# Conversation history

def create_contents(message, history=None):

    contents = []

    for item in (history or [])[-10:]:

        role = item.get("role")

        if role not in ("user", "assistant", "model"):
            continue

        text = str(
            item.get("content", "")
        )[:20000]

        if not text.strip():
            continue

        contents.append(
            types.Content(
                role="user" if role == "user" else "model",
                parts=[
                    types.Part.from_text(text=text)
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


# Normal AI response with retry

def ask_ai(
    message,
    mode="chat",
    subject="General",
    history=None
):

    if client is None:
        raise RuntimeError("Gemini API key is missing.")

    start = time.perf_counter()

    contents = create_contents(message, history)

    config = create_config(mode, subject)

    for attempt in range(1, MAX_ATTEMPTS + 1):

        try:

            response = client.models.generate_content(
                model=MODEL,
                contents=contents,
                config=config
            )

            answer = response.text or ""

            if not answer.strip():

                raise RuntimeError(
                    "Gemini returned an empty response."
                )

            return {
                "success": True,
                "response": answer,
                "model": MODEL,
                "response_time": round(
                    time.perf_counter() - start,
                    2
                )
            }

        except Exception as error:

            if (
                attempt >= MAX_ATTEMPTS
                or not is_retryable(error)
            ):
                raise

            wait_before_retry(error, attempt)


# Streaming AI response with safe retry

def stream_ai(
    message,
    mode="chat",
    subject="General",
    history=None
):

    if client is None:
        raise RuntimeError("Gemini API key is missing.")

    contents = create_contents(message, history)

    config = create_config(mode, subject)

    for attempt in range(1, MAX_ATTEMPTS + 1):

        received = False

        response = None

        retry_error = None

        try:

            response = client.models.generate_content_stream(
                model=MODEL,
                contents=contents,
                config=config
            )

            for chunk in response:

                text = chunk.text

                if text:

                    received = True

                    yield text

            if not received:

                raise RuntimeError(
                    "Gemini returned an empty response."
                )

            return

        except Exception as error:

            # Never restart a partially delivered answer.

            if (
                received
                or attempt >= MAX_ATTEMPTS
                or not is_retryable(error)
            ):
                raise

            retry_error = error

        finally:

            if response is not None:

                close_stream = getattr(
                    response,
                    "close",
                    None
                )

                if callable(close_stream):

                    try:
                        close_stream()
                    except Exception:
                        pass

        if retry_error is not None:

            wait_before_retry(
                retry_error,
                attempt
            )
