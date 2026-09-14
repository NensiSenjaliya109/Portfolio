from functools import lru_cache
from typing import List

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """
    All configuration lives here and is populated from environment variables /
    a local .env file. Nothing secret is ever hard-coded or shipped to the
    frontend — the frontend only ever talks to this backend over HTTP.
    """

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # --- App ---
    ENVIRONMENT: str = "development"
    PORT: int = 8000
    FRONTEND_ORIGINS: str = "http://localhost:5173"

    # --- Gmail (SMTP via App Password) ---
    # Create this at https://myaccount.google.com/apppasswords (requires 2-Step Verification).
    GMAIL_USER: str = ""
    GMAIL_APP_PASSWORD: str = ""
    OWNER_EMAIL: str = ""  # where contact + visit-notification emails are delivered; defaults to GMAIL_USER

    SMTP_HOST: str = "smtp.gmail.com"
    SMTP_PORT: int = 465

    # --- Resend (HTTP email API — use on cloud hosts where SMTP ports are blocked) ---
    RESEND_API_KEY: str = ""  # If set, emails are sent via Resend HTTP API instead of SMTP

    # --- Contact form ---
    CONTACT_RATE_LIMIT: str = "5/hour"

    # --- Visit notifications ---
    VISIT_NOTIFICATIONS_ENABLED: bool = True
    VISIT_NOTIFY_COOLDOWN_MINUTES: int = 30  # max one email per visitor IP per window, to avoid inbox spam
    GEO_LOOKUP_ENABLED: bool = False  # off by default; approximate IP geolocation via a third-party API

    @property
    def owner_email(self) -> str:
        return self.OWNER_EMAIL or self.GMAIL_USER

    @property
    def frontend_origins_list(self) -> List[str]:
        return [origin.strip() for origin in self.FRONTEND_ORIGINS.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
