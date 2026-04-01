"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center p-6">
        <div className="glass-card max-w-lg rounded-[28px] border p-8 shadow-2xl">
          <p className="text-sm uppercase tracking-[0.25em] text-[color:var(--muted)]">Something broke</p>
          <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl">The page hit an unexpected error.</h1>
          <p className="mt-4 text-sm text-[color:var(--muted)]">{error.message}</p>
          <button
            className="mt-6 rounded-full bg-[color:var(--foreground)] px-5 py-3 text-sm font-semibold text-white"
            onClick={reset}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
