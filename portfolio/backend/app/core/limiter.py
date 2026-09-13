from slowapi import Limiter
from slowapi.util import get_remote_address

# Keyed by client IP. Used to cap /api/contact submissions and protect
# against automated form spam.
limiter = Limiter(key_func=get_remote_address)
