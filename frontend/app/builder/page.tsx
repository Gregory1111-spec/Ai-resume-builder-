"use client";

import { useState } from "react";
import ResumeForm from "@/components/ResumeForm";
import ResumePreview from "@/components/ResumePreview";
import { generateResume, saveResume, type GenerateResumeInput, type ResumeContent } from "@/lib/api";

export default function BuilderPage() {
  const [content, setContent] = useState<ResumeContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleGenerate(input: GenerateResumeInput) {
    setLoading(true);
    setError(null);
    setSaved(false);
    try {
      const { content: generated } = await generateResume(input);
      setContent(generated);

      await saveResume({
        title: `${input.target_role} Resume`,
        target_role: input.target_role,
        industry: input.industry,
        content: generated,
      });
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-900">Build your resume</h1>
      <p className="mt-1 text-gray-600">
        Fill in your background and, optionally, a target job description. AI will draft a
        tailored resume you can refine.
      </p>

      {error && (
        <div className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}
      {saved && (
        <div className="mt-4 rounded-md bg-green-50 px-4 py-3 text-sm text-green-700">
          Resume generated and saved.
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <ResumeForm onGenerate={handleGenerate} loading={loading} />
        <ResumePreview content={content} />
      </div>
    </main>
  );
}
