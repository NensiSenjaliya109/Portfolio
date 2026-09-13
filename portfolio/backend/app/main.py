from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.core.config import get_settings
from app.core.limiter import limiter
from app.routers import contact, visit

settings = get_settings()

app = FastAPI(
    title="Nensi Senjaliya — Portfolio API",
    description="Backend for the portfolio site: contact form delivery and visit notifications via Gmail.",
    version="1.0.0",
)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.frontend_origins_list,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

app.include_router(contact.router)
app.include_router(visit.router)


@app.get("/")
def root():
    return {
        "message": "Nensi Senjaliya Portfolio API is running",
        "docs": "/docs",
        "health": "/health"
    }


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "environment": settings.ENVIRONMENT,
        "email_configured": bool(settings.GMAIL_USER and settings.GMAIL_APP_PASSWORD),
        "visit_notifications_enabled": settings.VISIT_NOTIFICATIONS_ENABLED,
        "geo_lookup_enabled": settings.GEO_LOOKUP_ENABLED,
    }

