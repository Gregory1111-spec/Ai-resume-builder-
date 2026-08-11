import uuid
from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict


class ResumeBase(BaseModel):
    title: str = "Untitled Resume"
    target_role: str | None = None
    industry: str | None = None
    content: dict[str, Any] = {}


class ResumeCreate(ResumeBase):
    pass


class ResumeOut(ResumeBase):
    id: uuid.UUID
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class GenerateResumeRequest(BaseModel):
    target_role: str
    industry: str | None = None
    experience_summary: str
    job_description: str | None = None
    tone: str = "professional"


class GenerateResumeResponse(BaseModel):
    content: dict[str, Any]
