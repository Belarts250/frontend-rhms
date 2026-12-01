"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePortal } from "./portal-context";
import { showErrorToast } from "./global-error-toasts";

// ─── SVG Icon Helpers ────────────────────────────────────────────────────────
function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function UserIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function EyeIcon({ hidden }: { hidden: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.5" />
      {hidden && <path d="M3 3l18 18" />}
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.35 12.23c0-.72-.06-1.24-.2-1.78H12v3.37h5.38a4.6 4.6 0 0 1-1.99 3.02v2.52h3.22c1.88-1.73 2.74-4.28 2.74-7.13Z"
      />
      <path
        fill="#34A853"
        d="M12 21.8c2.7 0 4.96-.9 6.61-2.44l-3.22-2.52c-.9.6-2.05.96-3.39.96-2.61 0-4.83-1.76-5.62-4.13H3.06v2.6A9.99 9.99 0 0 0 12 21.8Z"
      />
      <path
        fill="#FBBC05"
        d="M6.38 13.67A6 6 0 0 1 6.06 12c0-.58.11-1.14.32-1.67v-2.6H3.06A9.97 9.97 0 0 0 2 12c0 1.6.38 3.1 1.06 4.27l3.32-2.6Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.2c1.47 0 2.79.5 3.83 1.5l2.87-2.87C16.95 3.23 14.7 2.2 12 2.2a9.99 9.99 0 0 0-8.94 5.53l3.32 2.6C7.17 7.96 9.39 6.2 12 6.2Z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#111827"
        d="M16.77 12.63c.02 2.15 1.88 2.87 1.9 2.88-.02.05-.3 1.03-1 2.04-.6.87-1.23 1.74-2.22 1.76-.97.02-1.28-.57-2.39-.57-1.11 0-1.46.55-2.38.59-.96.04-1.69-.94-2.3-1.81-1.25-1.8-2.2-5.08-.92-7.28.64-1.09 1.77-1.78 3-1.8.94-.02 1.83.63 2.39.63.57 0 1.63-.78 2.75-.66.47.02 1.8.19 2.65 1.43-.07.04-1.58.92-1.48 2.79ZM14.96 7.16c.5-.61.84-1.47.75-2.32-.72.03-1.59.48-2.1 1.09-.46.53-.86 1.4-.75 2.23.8.06 1.61-.4 2.1-1Z"
      />
    </svg>
  );
}

// ─── LOGIN VIEW ───────────────────────────────────────────────────────────────
function LoginView({
  active,
}: {
  active: boolean;
}) {
  const { login, verifyOtp } = usePortal();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [challengeId, setChallengeId] = useState<string | null>(null);
  const [code, setCode] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!challengeId && (!email.trim() || !password)) {
      showErrorToast({ title: "Missing sign-in details", message: "Enter your email address and password." });
      return;
    }
    setIsSubmitting(true);
    const result = challengeId ? await verifyOtp(challengeId, code) : await login(email.trim(), password);
    setIsSubmitting(false);
    if (!result.success) {
      showErrorToast({
        title: challengeId ? "Verification failed" : "Sign-in failed",
        message: result.message || (challengeId ? "Unable to verify the code." : "Unable to sign in."),
      });
    }
    else if ("otpChallengeId" in result && typeof result.otpChallengeId === "string") setChallengeId(result.otpChallengeId);
  };

  return (
    <section className={`auth-view ${active ? "active" : ""}`} id="loginView">
      <h1>{challengeId ? "Verify your sign-in" : "Sign In"}</h1>
      <p className="auth-subtitle">
        {challengeId
          ? `Enter the six-digit code sent to ${email}.`
          : "Sign in with the account details sent to you by RCAHIMS."}
      </p>
      <div className="auth-title-line" />

      <form onSubmit={handleSubmit}>
        {!challengeId && <>
        <div className="auth-field">
          <label htmlFor="authEmail">Email Address</label>
          <div className="auth-input-wrap">
            <MailIcon className="auth-field-icon" />
            <input
              className="auth-input"
              id="authEmail"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        </>}

        {challengeId && <div className="auth-field"><label htmlFor="authOtp">Verification code</label><div className="auth-input-wrap"><MailIcon className="auth-field-icon" /><input className="auth-input" id="authOtp" inputMode="numeric" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} required /></div></div>}

        {!challengeId && <div className="auth-field">
          <label htmlFor="authPassword">Password</label>
          <div className="auth-input-wrap">
            <UserIcon className="auth-field-icon" />
            <input
              className="auth-input auth-password-input"
              id="authPassword"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              className="auth-password-toggle"
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((visible) => !visible)}
            >
              <EyeIcon hidden={!showPassword} />
            </button>
          </div>
        </div>}

        {/* Options */}
        {!challengeId && <div className="auth-options">
          <label className="auth-check">
            <input type="checkbox" id="rememberLogin" defaultChecked /> Keep me
            signed in
          </label>
          <Link
            className={`auth-forgot-link${isSubmitting ? " is-disabled" : ""}`}
            href={email.trim() ? `/forgot-password?email=${encodeURIComponent(email.trim())}` : "/forgot-password"}
            aria-disabled={isSubmitting}
            onClick={(event) => {
              if (isSubmitting) event.preventDefault();
            }}
          >
            Forgot password?
          </Link>
        </div>}

        <button className="auth-submit" id="loginSubmitBtn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Verifying…" : challengeId ? "Verify code" : "Sign in"} <span>→</span>
        </button>
      </form>

      <p className="auth-switch">
        Need access? Contact an RCAHIMS administrator for an invitation.
      </p>
    </section>
  );
}

// ─── SIGNUP VIEW ─────────────────────────────────────────────────────────────
// Retained temporarily for the existing auth-page layout while accounts remain invite-only.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function SignupView({
  active,
  onSwitchView,
  onSendLink,
  onProviderSignIn,
}: {
  active: boolean;
  onSwitchView: (v: "login" | "signup") => void;
  onSendLink: (email: string, name: string) => void;
  onProviderSignIn: (provider: "Google" | "Apple") => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    onSendLink(email.trim(), name.trim());
  };

  return (
    <section className={`auth-view ${active ? "active" : ""}`} id="signupView">
      <h1>Create Account</h1>
      <p className="auth-subtitle">
        Register your student, mentor, or evaluator account.
      </p>
      <div className="auth-title-line" />

      <form onSubmit={handleSubmit}>
        {/* Full Name */}
        <div className="auth-field">
          <label htmlFor="signupName">Full Name</label>
          <div className="auth-input-wrap">
            <UserIcon className="auth-field-icon" />
            <input
              className="auth-input"
              id="signupName"
              autoComplete="name"
              placeholder="Eric Mugisha"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        {/* Email */}
        <div className="auth-field">
          <label htmlFor="signupEmail">Email Address</label>
          <div className="auth-input-wrap">
            <MailIcon className="auth-field-icon" />
            <input
              className="auth-input"
              id="signupEmail"
              type="email"
              autoComplete="email"
              placeholder="student@rca.ac.rw"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <button className="auth-submit" id="signupSubmitBtn" type="submit">
          Send account link <span>→</span>
        </button>
      </form>

      {error && (
        <div className="auth-error" id="signupError" role="alert" style={{ display: "block", marginTop: "12px" }}>
          {error}
        </div>
      )}

      <div className="auth-divider">or register with</div>
      <div className="oauth-row">
        <button
          className="oauth-btn"
          type="button"
          data-oauth="Google"
          onClick={() => onProviderSignIn("Google")}
        >
          <span className="oauth-icon">
            <GoogleIcon />
          </span>{" "}
          Google
        </button>
        <button
          className="oauth-btn"
          type="button"
          data-oauth="Apple"
          onClick={() => onProviderSignIn("Apple")}
        >
          <span className="oauth-icon">
            <AppleIcon />
          </span>{" "}
          Apple
        </button>
      </div>

      <p className="auth-switch">
        Already registered?{" "}
        <button
          className="auth-link"
          id="backToLoginFromSignupBtn"
          type="button"
          onClick={() => onSwitchView("login")}
        >
          Sign In
        </button>
      </p>
    </section>
  );
}

/* Removed OTP verification view. Passwordless sign-in now uses MagicLinkView below.
function OtpView({
  active,
  otpEmail,
  onSwitchView,
}: {
  active: boolean;
  otpEmail: string;
  onSwitchView: (v: "login" | "signup" | "otp") => void;
}) {
  const { verifyOtp, addToast } = usePortal();
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleDigitChange = (index: number, val: string) => {
    const cleaned = val.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }
    const next = [...digits];
    next[index] = cleaned[cleaned.length - 1];
    setDigits(next);
    if (index < 5 && cleaned.length > 0) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (paste) {
      const next = [...digits];
      for (let i = 0; i < 6; i++) {
        next[i] = paste[i] || "";
      }
      setDigits(next);
      if (paste.length >= 6) {
        inputRefs.current[5]?.focus();
      }
    }
  };

  const fillPrototypeCode = () => {
    setDigits(["1", "2", "3", "4", "5", "6"]);
    setError(null);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError(null);
    const code = digits.join("");
    if (code.length < 6) {
      setError("Please enter the complete 6-digit verification code.");
      return;
    }
    const ok = verifyOtp(code);
    if (!ok) {
      setError("Invalid verification code. Please check your email or enter prototype code 123456.");
    }
  };

  return (
    <section className={`auth-view ${active ? "active" : ""}`} id="otpView">
      <h1>Verify your account</h1>
      <p className="auth-subtitle">
        Enter the 6-digit code sent to{" "}
        <span className="otp-email" id="otpEmailLabel">
          {otpEmail || "your email"}
        </span>
        .
      </p>
      <div className="auth-title-line" />

      <form onSubmit={handleSubmit}>
        <div className="otp-boxes" id="otpBoxes">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <input
              key={i}
              ref={(el) => {
                inputRefs.current[i] = el;
              }}
              className="otp-box"
              inputMode="numeric"
              maxLength={1}
              value={digits[i]}
              onChange={(e) => handleDigitChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              onPaste={handlePaste}
              aria-label={`OTP digit ${i + 1}`}
            />
          ))}
        </div>

        <div className="otp-help">
          <span id="otpTimer">Code expires in 04:59</span>
          <button
            className="auth-link"
            id="resendOtpBtn"
            type="button"
            onClick={() => {
              addToast("Code Resent", "A new 6-digit code has been dispatched to your email (Demo: 123456).");
            }}
          >
            Resend code
          </button>
        </div>

        <button className="auth-submit" id="verifyOtpBtn" type="submit">
          Verify & Access Portal <span>→</span>
        </button>
      </form>

      <button
        className="auth-link"
        id="backToLoginBtn"
        type="button"
        style={{ width: "100%", marginTop: "16px", textAlign: "center", display: "block" }}
        onClick={() => onSwitchView("login")}
      >
        ← Back to login
      </button>

      {error && (
        <div className="auth-error" id="otpError" role="alert" style={{ display: "block", marginTop: "12px" }}>
          {error}
        </div>
      )}

      <div
        className="otp-demo"
        style={{ cursor: "pointer" }}
        onClick={fillPrototypeCode}
        title="Click to auto-fill prototype code"
      >
        Prototype code: <strong>123456</strong> (click to autofill)
      </div>
    </section>
  );
}

*/

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function MagicLinkView({
  email,
  provider,
  onContinue,
  onBack,
}: {
  email: string;
  provider?: "Google" | "Apple";
  onContinue: () => void;
  onBack: () => void;
}) {
  return (
    <section className="auth-view active" id="magicLinkView">
      <h1>{provider ? `Continue with ${provider}` : "Check your inbox"}</h1>
      <p className="auth-subtitle">
        {provider
          ? `Your ${provider} sign-in is ready to continue securely.`
          : <>We sent a secure, one-time sign-in link to <strong>{email}</strong>.</>}
      </p>
      <div className="auth-title-line" />
      <div className="magic-link-notice" role="status">
        <MailIcon />
        <div><strong>{provider ? "Secure provider sign-in" : "Sign-in link sent"}</strong><span>{provider ? "Select continue to finish signing in." : "Open the link in your email to continue. For this frontend preview, use the button below."}</span></div>
      </div>
      <button className="auth-submit" type="button" onClick={onContinue}>
        {provider ? `Continue with ${provider}` : "Open secure sign-in link"} <span>→</span>
      </button>
      <button className="auth-link" type="button" style={{ width: "100%", marginTop: 18 }} onClick={onBack}>← Back to sign in</button>
    </section>
  );
}

export function AuthFormHeader() {
  return (
    <div className="auth-form-topbar">
      <div className="auth-form-identity">
        <span className="auth-form-logo" aria-hidden="true">
          <Image src="/image.png?v=20261020" alt="" width={32} height={32} />
        </span>
        <span className="auth-form-wordmark">
          <strong>RCAHIMS</strong>
          <small>Rwanda Coding Academy</small>
        </span>
      </div>
      <span className="auth-form-security">Secure access</span>
    </div>
  );
}

// ─── VISUAL SIDEBAR ──────────────────────────────────────────────────────────
export function AuthVisual() {
  return (
    <aside className="auth-visual" aria-hidden="true">
      <div className="auth-brand">
        <span className="auth-brand-mark">
          <Image src="/image.png?v=20261020" alt="" width={40} height={40} />
        </span>
        <span className="auth-brand-name"><strong>RCAHIMS</strong><small>Rwanda Coding Academy</small></span>
      </div>
      <div className="auth-visual-content">
        <h2 id="authHeroTitle">
          Where ideas become impact.
        </h2>
        <p id="authHeroCopy">
          One secure workspace for student teams, mentors, evaluators, milestones,
          and every stage of a Rwanda Coding Academy hackathon.
        </p>

        <div className="auth-features" id="authFeatures">
          {/* Feature 1 */}
          <div className="auth-feature-item">
            <div className="auth-feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3.5 7.5h6l2 2h9v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z" />
                <path d="M7 14h8M7 17h5" />
              </svg>
            </div>
            <div className="auth-feature-text">
              <strong>Team & Project Workspace</strong>
              <span>
                Roster management, team assignments & project milestones
              </span>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="auth-feature-item">
            <div className="auth-feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3.5" y="4" width="17" height="16" rx="2" />
                <path d="M7.5 2.5v3M16.5 2.5v3M3.5 9h17" />
                <path d="M8 13h3M13 13h3M8 16.5h3" />
              </svg>
            </div>
            <div className="auth-feature-text">
              <strong>Live Pitch & Presentation Timeline</strong>
              <span>
                Scheduled pitch slots, room coordination & live announcements
              </span>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="auth-feature-item">
            <div className="auth-feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="5" y="3.5" width="14" height="17" rx="2" />
                <path d="M8.5 3.5h7v3h-7zM8.5 11h1M11.5 11h4M8.5 14.5h1M11.5 14.5h4M8.5 18h1M11.5 18h4" />
              </svg>
            </div>
            <div className="auth-feature-text">
              <strong>100-Point Evaluator Rubric</strong>
              <span>
                Official criteria scoring for Excellence, Execution &
                Presentation
              </span>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="auth-feature-item">
            <div className="auth-feature-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 20V12h4v8M10 20V7h4v13M16 20V4h4v16" />
                <path d="M3 20h18" />
                <path d="m17 8 1.5 1.5L21 7" />
              </svg>
            </div>
            <div className="auth-feature-text">
              <strong>Live Leaderboard & Results</strong>
              <span>
                Instant score aggregation, rank analytics & automated
                certificates
              </span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function RecoveryVisual() {
  return (
    <aside className="auth-visual" aria-hidden="true">
      <div className="auth-brand">
        <span className="auth-brand-mark">
          <Image src="/image.png?v=20261020" alt="" width={40} height={40} />
        </span>
        <span className="auth-brand-name"><strong>RCAHIMS</strong><small>Rwanda Coding Academy</small></span>
      </div>
      <div className="auth-visual-content">
        <h2>Get back to building what matters.</h2>
        <p>Securely restore access to your RCAHIMS workspace, teams, schedules and project progress.</p>
        <div className="auth-features recovery-steps">
          <div className="auth-feature-item"><div className="auth-feature-icon">01</div><div className="auth-feature-text"><strong>Use the email registered with your RCA account.</strong></div></div>
          <div className="auth-feature-item"><div className="auth-feature-icon">02</div><div className="auth-feature-text"><strong>Open the password-reset link from your inbox.</strong></div></div>
          <div className="auth-feature-item"><div className="auth-feature-icon">03</div><div className="auth-feature-text"><strong>Return to your role-based workspace securely.</strong></div></div>
        </div>
      </div>
    </aside>
  );
}

// ─── AUTH GATE (root export) ─────────────────────────────────────────────────
export function AuthGate() {
  return (
    <section
      className="auth-gate"
      id="authGate"
      aria-label="RCAHIMS authentication"
    >
      <div className="auth-shell">
        <AuthVisual />

        <main className="auth-form-panel">
          <div className="auth-form">
            <AuthFormHeader />
            <LoginView active />
          </div>
        </main>
      </div>
    </section>
  );
}

export function PasswordChangeGate() {
  const { changePassword, logout } = usePortal();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (newPassword.length < 12) {
      showErrorToast({ title: "Password too short", message: "Your new password must be at least 12 characters." });
      return;
    }
    if (newPassword !== confirmation) {
      showErrorToast({ title: "Passwords do not match", message: "Enter the same new password in both fields." });
      return;
    }
    setIsSubmitting(true);
    const result = await changePassword(currentPassword, newPassword);
    setIsSubmitting(false);
    if (!result.success) showErrorToast({ title: "Password update failed", message: result.message || "Unable to change password." });
  };

  return (
    <section className="auth-gate" aria-label="Change your password">
      <div className="auth-shell">
        <AuthVisual />
        <main className="auth-form-panel">
          <div className="auth-form">
            <AuthFormHeader />
            <section className="auth-view active">
              <h1>Set a new password</h1>
              <p className="auth-subtitle">Your administrator supplied a temporary password. Change it before continuing.</p>
              <div className="auth-title-line" />
              <form onSubmit={handleSubmit}>
                <div className="auth-field">
                  <label htmlFor="currentPassword">Current password</label>
                  <div className="auth-input-wrap"><UserIcon className="auth-field-icon" /><input className="auth-input" id="currentPassword" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required /></div>
                </div>
                <div className="auth-field">
                  <label htmlFor="newPassword">New password</label>
                  <div className="auth-input-wrap"><UserIcon className="auth-field-icon" /><input className="auth-input" id="newPassword" type="password" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required /></div>
                </div>
                <div className="auth-field">
                  <label htmlFor="confirmPassword">Confirm new password</label>
                  <div className="auth-input-wrap"><UserIcon className="auth-field-icon" /><input className="auth-input" id="confirmPassword" type="password" autoComplete="new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required /></div>
                </div>
                <button className="auth-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving…" : "Save password"} <span>→</span></button>
              </form>
              <button className="auth-link" type="button" style={{ marginTop: "18px" }} onClick={logout}>Sign out</button>
            </section>
          </div>
        </main>
      </div>
    </section>
  );
}
