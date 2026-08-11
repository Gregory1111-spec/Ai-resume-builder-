from fastapi import APIRouter, HTTPException

from app import schemas
from app.services.ai_service import generate_resume_content

router = APIRouter(prefix="/api/ai", tags=["ai"])


@router.post("/generate-resume", response_model=schemas.GenerateResumeResponse)
def generate_resume(payload: schemas.GenerateResumeRequest):
    try:
        content = generate_resume_content(payload)
    except Exception as exc:  # noqa: BLE001 - surface a clean 502 to the client
        raise HTTPException(status_code=502, detail=f"AI generation failed: {exc}") from exc
    return schemas.GenerateResumeResponse(content=content)
