"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import Link from "next/link";

export function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setError(result.message ?? "Unable to sign in. Please try again.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-4 py-12 text-espresso-ink">
      <section className="w-full max-w-md rounded-3xl border border-ink-subtle bg-white p-7 shadow-sm sm:p-9">
        <Link href="/" className="mb-9 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-terracotta-accessible">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to Vuqentra
        </Link>
        <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-sand text-terracotta-accessible">
          <LockKeyhole aria-hidden="true" className="h-5 w-5" />
        </div>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-terracotta-accessible">
          Vuqentra admin
        </p>
        <h1 className="mt-2 font-serif text-3xl">Sign in to your inbox</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Review and manage project inquiries submitted through the website.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {error && (
            <p role="alert" className="rounded-xl border border-terracotta-accessible/40 bg-sand px-4 py-3 text-sm text-terracotta-accessible">
              {error}
            </p>
          )}
          <label className="block space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Username</span>
            <input
              autoComplete="username"
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="w-full rounded-xl border border-ink-subtle bg-paper px-4 py-3 outline-none transition focus:border-terracotta-accessible focus:ring-2 focus:ring-terracotta-accessible/15"
            />
          </label>
          <label className="block space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider">Password</span>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-ink-subtle bg-paper px-4 py-3 outline-none transition focus:border-terracotta-accessible focus:ring-2 focus:ring-terracotta-accessible/15"
            />
          </label>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta-accessible px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:brightness-95 disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign in"}
            {!submitting && <ArrowRight aria-hidden="true" className="h-4 w-4" />}
          </button>
        </form>
      </section>
    </main>
  );
}
