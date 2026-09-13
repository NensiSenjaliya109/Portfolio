import smtplib
import ssl
from email.message import EmailMessage
from email.utils import formataddr

from app.core.config import get_settings
from app.utils.logger import logger

settings = get_settings()


class MailerError(Exception):
    pass


def send_email(*, subject: str, body: str, reply_to: str | None = None) -> None:
    """
    Sends a plain-text email from the configured Gmail account to the owner's
    inbox. Uses SMTP over SSL with a Gmail App Password — never the account
    password itself. Credentials are read from environment variables only;
    they are never logged or returned to any client.
    """
    if not settings.GMAIL_USER or not settings.GMAIL_APP_PASSWORD:
        raise MailerError(
            "Email is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD in backend/.env "
            "(see backend/README.md for how to create a Gmail App Password)."
        )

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
        with smtplib.SMTP_SSL(settings.SMTP_HOST, settings.SMTP_PORT, context=context) as server:
            server.login(settings.GMAIL_USER, app_password)
            server.send_message(msg)
    except smtplib.SMTPAuthenticationError as exc:
        logger.error("Gmail authentication failed: %s", exc)
        raise MailerError(
            "Gmail rejected the credentials. Confirm GMAIL_USER/GMAIL_APP_PASSWORD are a valid App Password."
        ) from exc
    except Exception as exc:  # noqa: BLE001 — surface as a clean MailerError to callers
        logger.error("Failed to send email: %s", exc)
        raise MailerError("Could not send the email right now.") from exc
