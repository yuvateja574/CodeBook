import time
from collections import deque
from threading import Lock

from fastapi import HTTPException


class CloudRateLimiter:

    def __init__(self):
        self.requests = deque()
        self.daily_requests = deque()
        self.lock = Lock()

    def check(self):

        now = time.monotonic()

        with self.lock:

            while (
                self.requests
                and now - self.requests[0] >= 60
            ):
                self.requests.popleft()

            while (
                self.daily_requests
                and now - self.daily_requests[0] >= 86400
            ):
                self.daily_requests.popleft()

            if len(self.requests) >= 5:
                raise HTTPException(
                    status_code=429,
                    detail="Minute request limit reached."
                )

            if len(self.daily_requests) >= 50:
                raise HTTPException(
                    status_code=429,
                    detail="Daily request limit reached."
                )

            self.requests.append(now)
            self.daily_requests.append(now)


limiter = CloudRateLimiter()