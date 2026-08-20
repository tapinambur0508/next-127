"use client";

import Link from "next/link";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { register, type ApiError } from "@/lib/api";

import { useAuthStore } from "@/stores/authStore";

const SignUp = () => {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const setUser = useAuthStore((state) => state.setUser);

  const handleSubmit = async (formData: FormData) => {
    const userName = formData.get("userName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    setError("");
    setIsLoading(true);

    try {
      const user = await register({ email, password, userName });

      setUser(user);

      router.push("/profile");
    } catch (error) {
      setError(
        (error as ApiError).response?.data.error ?? (error as ApiError).message,
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-md px-5 py-16 md:px-8 md:py-24">
      <div className="animate-fade-up">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
          NoteHub
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl text-ink">
          Sign up
        </h1>
        <p className="mt-4 leading-relaxed text-ink-soft">
          Create an account and start writing in a quieter place.
        </p>
      </div>

      <form
        action={handleSubmit}
        className="animate-fade-up-delay-1 mt-10 space-y-5"
      >
        <div>
          <label
            htmlFor="sign-up-username"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-soft/70"
          >
            Username
          </label>
          <input
            id="sign-up-username"
            type="text"
            name="userName"
            required
            autoComplete="username"
            placeholder="Your name"
            disabled={isLoading}
            className="w-full border border-line bg-paper px-3 py-2 text-ink outline-none transition-colors focus:border-leaf disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="sign-up-email"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-soft/70"
          >
            Email
          </label>
          <input
            id="sign-up-email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            disabled={isLoading}
            className="w-full border border-line bg-paper px-3 py-2 text-ink outline-none transition-colors focus:border-leaf disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="sign-up-password"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-soft/70"
          >
            Password
          </label>
          <input
            id="sign-up-password"
            type="password"
            name="password"
            required
            autoComplete="new-password"
            placeholder="Choose a password"
            disabled={isLoading}
            className="w-full border border-line bg-paper px-3 py-2 text-ink outline-none transition-colors focus:border-leaf disabled:opacity-60"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="bg-leaf px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-leaf-bright disabled:opacity-60"
          >
            {isLoading ? "Registering…" : "Register"}
          </button>
          <Link
            href="/sign-in"
            className="nav-link text-sm font-medium text-ink-soft hover:text-ink"
          >
            Already have an account?
          </Link>
        </div>
      </form>
    </section>
  );
};

export default SignUp;
