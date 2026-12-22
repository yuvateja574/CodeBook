
from ai_brain import ask_ai, stream_ai, MODEL

print("=" * 50)
print("CodeBook AI - Backend Test")
print("=" * 50)

print("Model:", MODEL)

while True:

    question = input("\nYou: ").strip()

    if question.lower() == "exit":
        break

    if not question:
        continue

    try:

        result = ask_ai(question)

        print("\nCodeBook AI:")
        print(result["response"])

        print(
            "\nResponse time:",
            result["response_time"],
            "seconds"
        )

    except Exception as error:

        print(
            "\nAI request failed:",
            type(error).__name__
        )
