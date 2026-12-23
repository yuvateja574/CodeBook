from fastapi import Depends
from starlette.concurrency import run_in_threadpool

from user_auth import require_user
from user_limits import consume_user_quota


async def require_ai_access(
    user=Depends(require_user)
):

    await run_in_threadpool(
        consume_user_quota,
        user["id"]
    )

    return user