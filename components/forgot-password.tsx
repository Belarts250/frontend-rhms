"use client";

import Link from "next/link";
import { useState } from "react";
import { gatewayRequest } from "./auth-client";
import { AuthFormHeader, RecoveryVisual } from "./auth-gate";
import { showErrorToast } from "./global-error-toasts";

export function ForgotPassword() {
  const [email, setEmail] = useState(() => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get("email") || "";
  });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function requestReset(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const response = await gatewayRequest("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        suppressErrorToast: true,
      });
      if (!response.ok) {
        const payload = await response.json().catch(() => null) as { message?: unknown } | null;
        showErrorToast({
          title: "Reset link not sent",
          message: typeof payload?.message === "string" ? payload.message : "We could not send a reset link. Please try again.",
        });
        return;
      }
      setSent(true);
    } catch {
      showErrorToast({ title: "Service unavailable", message: "The authentication service is unavailable. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-gate recovery-gate" aria-label="Password recovery">
      <div className="auth-shell">
        <RecoveryVisual />
        <main className="auth-form-panel">
          <div className="auth-form">
            <AuthFormHeader />
            <section className="auth-view active" aria-labelledby="forgot-title">
              <span className="recovery-kicker">ACCOUNT RECOVERY</span>
              <h1 id="forgot-title">Forgot your password?</h1>
              <p className="auth-subtitle">{sent ? `Reset instructions have been sent to ${email}.` : "Enter the email address connected to your RCAHIMS account and we will help you get back in."}</p>
              <div className="auth-title-line" />
              {sent ? (
                <div className="recovery-success" role="status"><strong>Check your inbox</strong><span>Follow the reset link to choose a new password.</span></div>
              ) : (
                <form onSubmit={requestReset}>
                  <div className="auth-field"><label htmlFor="reset-email">Email address</label><div className="auth-input-wrap"><svg className="auth-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg><input className="auth-input" id="reset-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@rca.ac.rw" autoComplete="email" required /></div></div>
                  <button className="auth-submit" type="submit" disabled={submitting}>{submitting ? "Sending…" : <>Send reset link <span aria-hidden="true">→</span></>}</button>
                </form>
              )}
              <Link className="auth-link recovery-back" href="/login">← Back to sign in</Link>
            </section>
          </div>
        </main>
      </div>
    </section>
  );
}
