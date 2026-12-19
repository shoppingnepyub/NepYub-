"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const { loginWithEmail, loginWithGoogle, configured } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await loginWithEmail(email, password);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't sign in. Check your details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-2xl font-700 text-ink">Sign in to NepYub</h1>
      {!configured && (
        <p className="mt-3 rounded-lg bg-brand-50 p-3 text-xs text-brand-dark">
          Firebase isn&apos;t configured yet — sign-in is disabled until you add your project keys to
          .env.local (see README.md).
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-muted">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
        </div>
        {error && <p className="text-xs text-danger">{error}</p>}
        <Button type="submit" className="w-full" disabled={loading || !configured}>
          {loading ? "Signing in…" : "Sign In"}
        </Button>
      </form>

      <div className="mt-4 flex items-center gap-3 text-xs text-ink-muted">
        <span className="h-px flex-1 bg-black/10" /> or <span className="h-px flex-1 bg-black/10" />
      </div>

      <div className="mt-4 space-y-2">
        <Button
          variant="ghost"
          className="w-full"
          disabled={!configured}
          onClick={() => loginWithGoogle().then(() => router.push("/dashboard"))}
        >
          Continue with Google
        </Button>
        <Link href="/auth/login/phone">
          <Button variant="ghost" className="w-full">
            Continue with Mobile Number (OTP)
          </Button>
        </Link>
      </div>

      <p className="mt-6 text-center text-sm text-ink-muted">
        New to NepYub?{" "}
        <Link href="/auth/register" className="font-medium text-brand hover:underline">
          Create an account
        </Link>
      </p>
      <p className="mt-2 text-center text-sm">
        <Link href="/auth/forgot-password" className="text-ink-muted hover:text-brand">
          Forgot password?
        </Link>
      </p>
    </div>
  );
}
