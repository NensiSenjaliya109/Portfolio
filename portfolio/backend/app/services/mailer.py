import smtplib
import ssl
from email.message import EmailMessage
from email.utils import formataddr

import httpx

from app.core.config import get_settings
from app.utils.logger import logger

settings = get_settings()


class MailerError(Exception):
    pass


def send_email(*, subject: str, body: str, reply_to: str | None = None) -> None:
    """
    Sends a plain-text email to the owner's inbox.

    Strategy:
      1. If RESEND_API_KEY is configured, use Resend's HTTP API (works on
         cloud hosts like Render where outgoing SMTP ports are blocked).
      2. Otherwise, fall back to Gmail SMTP with an App Password (ideal for
         local development).

    Credentials are read from environment variables only; they are never
    logged or returned to any client.
    """
    if settings.RESEND_API_KEY:
        _send_via_resend(subject=subject, body=body, reply_to=reply_to)
    elif settings.GMAIL_USER and settings.GMAIL_APP_PASSWORD:
        _send_via_smtp(subject=subject, body=body, reply_to=reply_to)
    else:
        raise MailerError(
            "Email is not configured. Set RESEND_API_KEY (for cloud) or "
            "GMAIL_USER + GMAIL_APP_PASSWORD (for local) in backend/.env."
        )


# ── Resend HTTP API ──────────────────────────────────────────────────────────

def _send_via_resend(*, subject: str, body: str, reply_to: str | None = None) -> None:
    """Send email via Resend's HTTP API (no SMTP ports needed)."""
    destination = settings.owner_email
    if not destination:
        raise MailerError("No destination address configured. Set OWNER_EMAIL or GMAIL_USER in backend/.env.")

    # Resend requires a verified domain for "from". Use their built-in sender.
    from_address = "onboarding@resend.dev"

    payload = {
        "from": f"Portfolio Site <{from_address}>",
        "to": [destination],
        "subject": subject,
        "text": body,
    }
    if reply_to:
        payload["reply_to"] = reply_to

    try:
        response = httpx.post(
            "https://api.resend.com/emails",
            headers={
                "Authorization": f"Bearer {settings.RESEND_API_KEY}",
                "Content-Type": "application/json",
            },
            json=payload,
            timeout=10,
        )
        if response.status_code >= 400:
            logger.error("Resend API error (%s): %s", response.status_code, response.text)
            raise MailerError(f"Resend API rejected the request: {response.text}")
        logger.info("Email sent via Resend API (status %s)", response.status_code)
    except httpx.TimeoutException as exc:
        logger.error("Resend API timeout: %s", exc)
        raise MailerError("Email service timed out. Please try again.") from exc
    except MailerError:
        raise
    except Exception as exc:
        logger.error("Resend API unexpected error: %s", exc)
        raise MailerError(f"Could not send the email right now ({type(exc).__name__}).") from exc


# ── Gmail SMTP (local development) ───────────────────────────────────────────

def _send_via_smtp(*, subject: str, body: str, reply_to: str | None = None) -> None:
    """Send email via Gmail SMTP with an App Password (for local development)."""
    if not settings.owner_email:
        raise MailerError("No destination address configured. Set OWNER_EMAIL or GMAIL_USER in backend/.env.")

    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = formataddr(("Portfolio Site", settings.GMAIL_USER))
    msg["To"] = settings.owner_email
    if reply_to:
        msg["Reply-To"] = reply_to
    msg.set_content(body)

    app_password = settings.GMAIL_APP_PASSWORD.replace(" ", "").strip()
    context = ssl.create_default_context()

    try:
        with smtplib.SMTP_SSL(settings.SMTP_HOST, 465, context=context, timeout=10) as server:
            server.login(settings.GMAIL_USER, app_password)
            server.send_message(msg)
        logger.info("Email sent via Gmail SMTP (port 465)")
    except smtplib.SMTPAuthenticationError as exc:
        logger.error("Gmail authentication failed: %s", exc)
        raise MailerError(
            "Gmail rejected the credentials. Confirm GMAIL_USER/GMAIL_APP_PASSWORD are a valid App Password."
        ) from exc
    except Exception as exc:
        logger.error("SMTP failed: %s", exc)
        raise MailerError("Could not send the email right now.") from exc
