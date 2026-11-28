"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    posthog.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-[#030303] text-white flex min-h-screen items-center justify-center p-6 antialiased">
        <main className="max-w-lg text-center">
          <h1 className="text-2xl font-semibold">Something went wrong</h1>
          <p className="mt-3 text-white/75">
            An unexpected error occurred. Please try again.
          </p>
          <button
            className="mt-6 rounded bg-white px-4 py-2 font-medium text-black"
            onClick={reset}
            type="button"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
