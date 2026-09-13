from fastapi import APIRouter, HTTPException, Request

from app.core.config import get_settings
from app.core.limiter import limiter
from app.schemas.contact import ContactRequest, ContactResponse
from app.services.mailer import MailerError, send_email
from app.utils.logger import logger

router = APIRouter(prefix="/api", tags=["contact"])
settings = get_settings()


@router.post("/contact", response_model=ContactResponse)
@limiter.limit(settings.CONTACT_RATE_LIMIT)
async def submit_contact_form(request: Request, payload: ContactRequest) -> ContactResponse:
    subject = f"Portfolio contact: {payload.subject}"
    body = (
        f"New message from your portfolio contact form.\n\n"
        f"Name: {payload.name}\n"
        f"Email: {payload.email}\n"
        f"Subject: {payload.subject}\n\n"
        f"Message:\n{payload.message}\n"
    )

    try:
        send_email(subject=subject, body=body, reply_to=payload.email)
    except MailerError as exc:
        logger.error("Contact form email failed: %s", exc)
        raise HTTPException(status_code=502, detail=str(exc)) from exc

    return ContactResponse(success=True, detail="Message sent successfully.")
