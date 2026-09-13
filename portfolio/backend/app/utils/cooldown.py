import time
from threading import Lock

_last_seen: dict[str, float] = {}
_lock = Lock()


def should_notify(key: str, cooldown_minutes: int) -> bool:
    """
    Returns True (and records the hit) only if `key` (typically an IP address)
    hasn't been seen within the cooldown window. Keeps a single visitor
    refreshing the page from generating an email every few seconds.

    In-memory only — fine for a single-process deployment. If you scale to
    multiple workers/instances, swap this for a shared store (e.g. Redis).
    """
    now = time.time()
    window_seconds = cooldown_minutes * 60

    with _lock:
        last = _last_seen.get(key)
        if last is not None and (now - last) < window_seconds:
            return False
        _last_seen[key] = now
        return True
