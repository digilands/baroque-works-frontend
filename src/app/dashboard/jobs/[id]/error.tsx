"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function JobDetailsError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Job details failed to load:", error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center px-6 text-center">
      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-2xl" aria-hidden="true">
        🧰
      </span>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a8051]">Job details</p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900">This job didn&apos;t come through</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
        The job list is still here, but its details could not be loaded. Try again, or return to your requests.
      </p>
      {error.digest && <p className="mt-3 text-[11px] text-gray-400">Reference: {error.digest}</p>}
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button onClick={retry} className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-black">
          Try again
        </button>
        <Link href="/dashboard/jobs" className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-50">
          Back to jobs
        </Link>
      </div>
    </div>
  );
}
