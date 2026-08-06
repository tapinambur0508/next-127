"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface ModalProps {
  children: React.ReactNode;
}

function Modal({ children }: ModalProps) {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        router.back();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [router]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        aria-label="Close modal"
        onClick={handleBack}
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-lg border border-line bg-paper p-6 shadow-lg sm:p-8">
        <button
          type="button"
          onClick={handleBack}
          className="absolute right-4 top-4 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
        >
          Close
        </button>

        <div className="pr-12 [&_h1]:font-[family-name:var(--font-fraunces)] [&_h1]:text-3xl [&_h1]:text-ink [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-ink-soft [&_span]:mt-6 [&_span]:inline-block [&_span]:text-sm [&_span]:font-medium [&_span]:text-leaf [&_time]:text-sm [&_time]:text-ink-soft">
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;
