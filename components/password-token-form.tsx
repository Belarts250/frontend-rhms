"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { gatewayRequest } from "./auth-client";
import { AuthFormHeader, AuthVisual, EyeIcon, UserIcon } from "./auth-gate";
import { showErrorToast, showSuccessToast } from "./global-error-toasts";

export function PasswordTokenForm({ token, purpose }: { token?: string; purpose: "setup" | "reset" }) {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const isSetup = purpose === "setup";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) {
      showErrorToast({ title: "Invalid link", message: "This link is incomplete. Request a new link from the administrator." });
      return;
    }
    if (password.length < 12) {
      showErrorToast({ title: "Password too short", message: "Your password must contain at least 12 characters." });
      return;
    }
    if (password !== confirmation) {
      showErrorToast({ title: "Passwords do not match", message: "Enter the same new password in both fields." });
      return;
    }
    setSubmitting(true);
    try {
      const response = await gatewayRequest(`/api/auth/${isSetup ? "setup" : "reset"}-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });
      if (!response.ok) {
        return;
      }
      setPassword("");
      setConfirmation("");
      showSuccessToast({
        title: isSetup ? "Password set successfully" : "Password reset successfully",
        message: "Your new password is ready. Redirecting you to sign in…",
      });
      window.setTimeout(() => router.push("/login"), 900);
    } catch {
      // gatewayRequest has already displayed the service error as a toast.
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-gate recovery-gate" aria-label={isSetup ? "Set up password" : "Reset password"}>
      <div className="auth-shell">
        <AuthVisual />
        <main className="auth-form-panel">
          <div className="auth-form">
            <AuthFormHeader />
            <section className="auth-view active" aria-labelledby="password-token-title">
              <h1 id="password-token-title">{isSetup ? "Set up your password" : "Reset your password"}</h1>
              <p className="auth-subtitle">Choose a strong new password to securely access your role-based workspace.</p>
              <div className="auth-title-line" />
              <form onSubmit={submit}>
                <div className="auth-field"><label htmlFor="new-password">New password</label><div className="auth-input-wrap"><UserIcon className="auth-field-icon" /><input className="auth-input auth-password-input" id="new-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" minLength={12} required /><button className="auth-password-toggle" type="button" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)}><EyeIcon hidden={!showPassword} /></button></div></div>
                <div className="auth-field"><label htmlFor="confirm-password">Confirm new password</label><div className="auth-input-wrap"><UserIcon className="auth-field-icon" /><input className="auth-input auth-password-input" id="confirm-password" type={showConfirmation ? "text" : "password"} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} autoComplete="new-password" minLength={12} required /><button className="auth-password-toggle" type="button" aria-label={showConfirmation ? "Hide password confirmation" : "Show password confirmation"} aria-pressed={showConfirmation} onClick={() => setShowConfirmation((visible) => !visible)}><EyeIcon hidden={!showConfirmation} /></button></div></div>
                <button className="auth-submit" type="submit" disabled={submitting || !token}>{submitting ? "Saving…" : "Save password"}</button>
              </form>
              <Link className="auth-link recovery-back" href="/login">← Back to sign in</Link>
            </section>
          </div>
        </main>
      </div>
    </section>
  );
}
