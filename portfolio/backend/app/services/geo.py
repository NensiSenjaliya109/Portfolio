import ipaddress

import httpx

from app.core.config import get_settings
from app.utils.logger import logger

settings = get_settings()

# Free, keyless IP geolocation lookup. Only ever called when GEO_LOOKUP_ENABLED=true
# and only for the coarse fields below (country/region/city) — never anything more
# precise. Swap this out for a paid provider if you need higher accuracy or volume.
GEO_API_URL = "http://ip-api.com/json/{ip}?fields=status,country,regionName,city"


def is_public_ip(ip: str) -> bool:
    try:
        addr = ipaddress.ip_address(ip)
        return not (addr.is_private or addr.is_loopback or addr.is_reserved or addr.is_link_local)
    except ValueError:
        return False


async def lookup_approximate_location(ip: str) -> str | None:
    """
    Returns a short 'City, Region, Country' string, or None if lookups are
    disabled, the IP is private/local, or the lookup fails for any reason.
    This never raises — a failed geolocation should never block a visit
    notification or a contact form submission.
    """
    if not settings.GEO_LOOKUP_ENABLED or not is_public_ip(ip):
        return None

    try:
        async with httpx.AsyncClient(timeout=2.5) as client:
            resp = await client.get(GEO_API_URL.format(ip=ip))
            data = resp.json()
            if data.get("status") != "success":
                return None
            parts = [p for p in (data.get("city"), data.get("regionName"), data.get("country")) if p]
            return ", ".join(parts) if parts else None
    except Exception as exc:  # noqa: BLE001
        logger.warning("Geo lookup failed (non-fatal): %s", exc)
        return None
