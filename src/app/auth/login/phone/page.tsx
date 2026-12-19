"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ConfirmationResult } from "firebase/auth";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

const RECAPTCHA_CONTAINER_ID = "recaptcha-container";

export default function PhoneLoginPage() {
  const { startPhoneSignIn, configured } = useAuth();
  const router = useRouter();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      // Nepali mobile numbers: convert local "98XXXXXXXX" to E.164 "+977..."
      const digits = mobile.replace(/\D/g, "");
      const e164 = digits.startsWith("977") ? `+${digits}` : `+977${digits}`;
      const result = await startPhoneSignIn(e164, RECAPTCHA_CONTAINER_ID);
      setConfirmation(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't send the OTP. Try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!confirmation) return;
    setError(null);
    setLoading(true);
    try {
      await confirmation.confirm(otp);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid code. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-2xl font-700 text-ink">Sign in with Mobile Number</h1>
      {!configured && (
        <p className="mt-3 rounded-lg bg-brand-50 p-3 text-xs text-brand-dark">
          Firebase isn&apos;t configured yet, and Phone Auth also needs to be enabled in the
          Firebase Console (Authentication → Sign-in method → Phone). See README.md.
        </p>
      )}

      {!confirmation ? (
        <form onSubmit={handleSendOtp} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">Mobile Number</label>
            <div className="flex items-center rounded-lg border border-black/10 px-3 focus-within:border-brand">
              <span className="text-sm text-ink-muted">+977</span>
              <input
                type="tel"
                required
                placeholder="98XXXXXXXX"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full bg-transparent py-2.5 px-2 text-sm outline-none"
              />
            </div>
          </div>
          {error && <p className="text-xs text-danger">{error}</p>}
          {/* Firebase renders its invisible reCAPTCHA widget into this div. */}
          <div id={RECAPTCHA_CONTAINER_ID} />
          <Button type="submit" className="w-full" disabled={loading || !configured}>
            {loading ? "Sending code…" : "Send OTP"}
          </Button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-muted">
              Enter the 6-digit code sent to +977{mobile}
            </label>
            <input
              type="text"
              inputMode="numeric"
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full rounded-lg border border-black/10 px-3 py-2.5 text-center font-mono text-lg tracking-widest outline-none focus:border-brand"
            />
          </div>
          {error && <p className="text-xs text-danger">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Verifying…" : "Verify & Sign In"}
          </Button>
        </form>
      )}
    </div>
  );
}
