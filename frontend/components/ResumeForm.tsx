"use client";

import { useState } from "react";
import type { GenerateResumeInput } from "@/lib/api";

interface Props {
  onGenerate: (input: GenerateResumeInput) => void;
  loading: boolean;
}

export default function ResumeForm({ onGenerate, loading }: Props) {
  const [targetRole, setTargetRole] = useState("");
  const [industry, setIndustry] = useState("");
  const [experience, setExperience] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onGenerate({
      target_role: targetRole,
      industry: industry || undefined,
      experience_summary: experience,
      job_description: jobDescription || undefined,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Target role</label>
        <input
          required
          value={targetRole}
          onChange={(e) => setTargetRole(e.target.value)}
          placeholder="Senior Software Engineer"
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Industry</label>
        <input
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          placeholder="Tech"
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Your experience (paste rough notes, past roles, achievements)
        </label>
        <textarea
          required
          rows={6}
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          placeholder="5 years building backend services at a fintech startup. Led migration to microservices..."
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Target job description (optional, improves tailoring)
        </label>
        <textarea
          rows={6}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job posting here..."
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-brand-600 px-6 py-3 font-medium text-white shadow hover:bg-brand-700 disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate with AI"}
      </button>
    </form>
  );
}
