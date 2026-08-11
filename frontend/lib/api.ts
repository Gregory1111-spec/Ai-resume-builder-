const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface ResumeContent {
  summary: string;
  skills: string[];
  experience: { title: string; company: string; bullets: string[] }[];
  keywords_matched: string[];
}

export interface GenerateResumeInput {
  target_role: string;
  industry?: string;
  experience_summary: string;
  job_description?: string;
  tone?: string;
}

export interface Resume {
  id: string;
  title: string;
  target_role: string | null;
  industry: string | null;
  content: ResumeContent | Record<string, never>;
  created_at: string;
  updated_at: string;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API error ${res.status}: ${body}`);
  }
  return res.json() as Promise<T>;
}

export function generateResume(input: GenerateResumeInput) {
  return request<{ content: ResumeContent }>("/api/ai/generate-resume", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function saveResume(payload: {
  title: string;
  target_role: string;
  industry?: string;
  content: ResumeContent;
}) {
  return request<Resume>("/api/resumes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function listResumes() {
  return request<Resume[]>("/api/resumes");
}
