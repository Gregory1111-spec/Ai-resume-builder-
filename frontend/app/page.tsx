import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-brand-700">AI Resume Builder</h1>
      <p className="max-w-xl text-lg text-gray-600">
        Generate an ATS-optimized, AI-tailored resume in seconds. Paste a job description
        and let AI match your experience to it.
      </p>
      <Link
        href="/builder"
        className="rounded-lg bg-brand-600 px-6 py-3 font-medium text-white shadow hover:bg-brand-700"
      >
        Start building
      </Link>
    </main>
  );
}
