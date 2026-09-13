from pydantic import BaseModel, Field


class VisitRequest(BaseModel):
    """
    Non-sensitive request metadata sent once per browser session when the
    portfolio is opened. No cookies, fingerprinting, or third-party trackers
    are involved — see backend/README for the full data-handling note.
    """

    page: str = Field(default="/", max_length=300)
    referrer: str = Field(default="direct", max_length=300)
    user_agent: str = Field(default="", max_length=500)
    language: str = Field(default="", max_length=50)
    viewport: str = Field(default="", max_length=30)
    client_timestamp: str = Field(default="", max_length=60)


class VisitResponse(BaseModel):
    success: bool
    notified: bool
    detail: str
