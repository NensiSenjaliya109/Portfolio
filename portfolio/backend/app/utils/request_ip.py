from fastapi import Request


def get_client_ip(request: Request) -> str:
    """
    Prefers X-Forwarded-For (set by most reverse proxies / hosting platforms
    like Render, Railway, Vercel, Nginx) and falls back to the direct socket
    address. Takes the first (left-most / original client) entry only.
    """
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"
