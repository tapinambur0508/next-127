"use client";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

function Error({ error, reset }: ErrorProps) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <h1 className="font-[family-name:var(--font-fraunces)] text-4xl text-ink">
        Something went wrong
      </h1>
      <p className="mt-4 text-ink-soft">{error.message}</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-8 bg-leaf px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-leaf-bright"
      >
        Retry
      </button>
    </section>
  );
}

export default Error;
