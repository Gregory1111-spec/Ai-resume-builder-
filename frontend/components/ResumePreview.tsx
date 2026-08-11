import type { ResumeContent } from "@/lib/api";

export default function ResumePreview({ content }: { content: ResumeContent | null }) {
  if (!content) {
    return (
      <div className="flex h-full min-h-[400px] items-center justify-center rounded-lg border border-dashed border-gray-300 text-gray-400">
        Your generated resume will appear here
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-600">Summary</h2>
        <p className="mt-1 text-gray-700">{content.summary}</p>
      </section>

      <section className="mt-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-600">Skills</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {content.skills?.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-600">Experience</h2>
        <div className="mt-2 flex flex-col gap-4">
          {content.experience?.map((role, i) => (
            <div key={i}>
              <p className="font-medium text-gray-900">
                {role.title} · {role.company}
              </p>
              <ul className="mt-1 list-disc pl-5 text-sm text-gray-700">
                {role.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {content.keywords_matched?.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Keywords matched from job description
          </h2>
          <p className="mt-1 text-sm text-gray-600">{content.keywords_matched.join(", ")}</p>
        </section>
      )}
    </div>
  );
}
