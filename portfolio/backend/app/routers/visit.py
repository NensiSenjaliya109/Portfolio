from datetime import datetime, timezone

from fastapi import APIRouter, Request

from app.core.config import get_settings
from app.schemas.visit import VisitRequest, VisitResponse
from app.services.geo import lookup_approximate_location
from app.services.mailer import MailerError, send_email
from app.utils.cooldown import should_notify
from app.utils.logger import logger
from app.utils.request_ip import get_client_ip

router = APIRouter(prefix="/api", tags=["visit"])
settings = get_settings()


@router.post("/visit", response_model=VisitResponse)
async def log_visit(request: Request, payload: VisitRequest) -> VisitResponse:
    """
    Fire-and-forget endpoint pinged once per browser session when the
    portfolio loads. Never returns an error to the client — a failure here
    should never be visible to a visitor browsing the site.
    """
    if not settings.VISIT_NOTIFICATIONS_ENABLED:
        return VisitResponse(success=True, notified=False, detail="Visit notifications are disabled.")

    client_ip = get_client_ip(request)

    if not should_notify(client_ip, settings.VISIT_NOTIFY_COOLDOWN_MINUTES):
        return VisitResponse(success=True, notified=False, detail="Skipped — within cooldown window for this visitor.")

    approx_location = await lookup_approximate_location(client_ip)
    server_time = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC")

    body_lines = [
        "Someone opened your portfolio.",
        "",
        f"Time (server): {server_time}",
        f"Time (visitor's browser): {payload.client_timestamp or 'unknown'}",
        f"Page: {payload.page}",
        f"Referrer: {payload.referrer}",
        f"Approximate location: {approx_location or 'not looked up'}",
        f"Language: {payload.language}",
        f"Viewport: {payload.viewport}",
        f"Browser (user agent): {payload.user_agent}",
    ]

    try:
        send_email(subject="New portfolio visit", body="\n".join(body_lines))
    except MailerError as exc:
        # Log only — never surface this to the visitor.
        logger.warning("Visit notification email failed: %s", exc)
        return VisitResponse(success=True, notified=False, detail="Logged, but the notification email failed.")

    return VisitResponse(success=True, notified=True, detail="Visit logged and owner notified.")
