import asyncio

from starlette.responses import JSONResponse


MAX_BODY_SIZE = 512 * 1024
MAX_CONCURRENT_REQUESTS = 2


class CloudSecurityMiddleware:

    def __init__(self, app):

        self.app = app
        self.active_requests = 0
        self.lock = asyncio.Lock()

    async def __call__(self, scope, receive, send):

        if (
            scope["type"] != "http"
            or scope["method"] != "POST"
        ):
            await self.app(scope, receive, send)
            return

        async with self.lock:

            if self.active_requests >= MAX_CONCURRENT_REQUESTS:

                response = JSONResponse(
                    {"detail": "Server busy. Try again later."},
                    status_code=429
                )

                await response(scope, receive, send)
                return

            self.active_requests += 1

        try:

            body = bytearray()

            while True:

                message = await receive()

                if message["type"] == "http.disconnect":
                    return

                chunk = message.get("body", b"")

                if len(body) + len(chunk) > MAX_BODY_SIZE:

                    response = JSONResponse(
                        {"detail": "Request body too large."},
                        status_code=413
                    )

                    await response(scope, receive, send)
                    return

                body.extend(chunk)

                if not message.get("more_body", False):
                    break

            delivered = False

            async def replay_body():

                nonlocal delivered

                if not delivered:

                    delivered = True

                    return {
                        "type": "http.request",
                        "body": bytes(body),
                        "more_body": False
                    }

                return await receive()

            await self.app(scope, replay_body, send)

        finally:

            async with self.lock:
                self.active_requests -= 1