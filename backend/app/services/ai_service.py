import json

from openai import OpenAI

from app.config import settings
from app.schemas import GenerateResumeRequest

_client: OpenAI | None = None


def get_client() -> OpenAI:
    global _client
    if _client is None:
        _client = OpenAI(api_key=settings.openai_api_key)
    return _client


SYSTEM_PROMPT = """You are an expert resume writer and ATS optimization specialist.
Given a candidate's target role, experience summary, and (optionally) a target job
description, produce a structured resume as JSON with this exact shape:

{
  "summary": "2-3 sentence professional summary",
  "skills": ["skill 1", "skill 2", ...],
  "experience": [
    {"title": "...", "company": "...", "bullets": ["quantified achievement bullet", ...]}
  ],
  "keywords_matched": ["keyword from job description that was incorporated", ...]
}

Use strong action verbs and quantify achievements wherever plausible. If a job description
is provided, prioritize its keywords and required skills. Respond with ONLY the JSON object,
no markdown fences, no commentary.
"""


def generate_resume_content(req: GenerateResumeRequest) -> dict:
    user_prompt = f"""Target role: {req.target_role}
Industry: {req.industry or "not specified"}
Tone: {req.tone}

Candidate experience summary:
{req.experience_summary}

Target job description:
{req.job_description or "not provided"}
"""

    client = get_client()
    response = client.chat.completions.create(
        model=settings.openai_model,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt},
        ],
        temperature=0.7,
        response_format={"type": "json_object"},
    )

    raw = response.choices[0].message.content or "{}"
    return json.loads(raw)
