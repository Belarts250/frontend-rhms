"use client";

import { useEffect, useRef, useState } from "react";

export type GlobalToastDetail = {
  title: string;
  message: string;
  tone?: "success" | "error";
};

const eventName = "rca:toast";
const legacyErrorEventName = "rca:error-toast";

export function showErrorToast(detail: GlobalToastDetail) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<GlobalToastDetail>(eventName, { detail: { ...detail, tone: "error" } }));
}

export function showSuccessToast(detail: GlobalToastDetail) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<GlobalToastDetail>(eventName, { detail: { ...detail, tone: "success" } }));
}

export function GlobalErrorToasts() {
  const [toasts, setToasts] = useState<Array<GlobalToastDetail & { id: string; tone: "success" | "error" }>>([]);
  const lastToast = useRef<{ key: string; at: number } | null>(null);

  useEffect(() => {
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<GlobalToastDetail>).detail;
      if (!detail?.title || !detail.message) return;
      const key = `${detail.title}:${detail.message}`;
      const now = Date.now();
      if (lastToast.current?.key === key && now - lastToast.current.at < 1500) return;
      lastToast.current = { key, at: now };

      const id = crypto.randomUUID();
      setToasts((current) => [...current.slice(-2), { ...detail, id, tone: detail.tone || "error" }]);
      window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 5000);
    };

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      const message = event.reason instanceof Error ? event.reason.message : "An unexpected error occurred.";
      showErrorToast({ title: "Something went wrong", message });
    };

    const onWindowError = () => {
      showErrorToast({ title: "Something went wrong", message: "The page encountered an unexpected error. Please try again." });
    };

    window.addEventListener(eventName, onToast);
    window.addEventListener(legacyErrorEventName, onToast);
    window.addEventListener("unhandledrejection", onUnhandledRejection);
    window.addEventListener("error", onWindowError);
    return () => {
      window.removeEventListener(eventName, onToast);
      window.removeEventListener(legacyErrorEventName, onToast);
      window.removeEventListener("unhandledrejection", onUnhandledRejection);
      window.removeEventListener("error", onWindowError);
    };
  }, []);

  return (
    <div className="global-toast-area" aria-live="assertive" aria-atomic="true">
      {toasts.map((toast) => (
        <div className={`global-toast ${toast.tone}`} key={toast.id} role={toast.tone === "error" ? "alert" : "status"}>
          <span className="global-toast-icon" aria-hidden="true">
            {toast.tone === "error" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round">
                <path d="M12 7v6" />
                <path d="M12 17.25h.01" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6.5 12.5 3.6 3.6 7.4-8" />
              </svg>
            )}
          </span>
          <div><strong>{toast.title}</strong><p>{toast.message}</p></div>
          <button type="button" aria-label="Dismiss notification" onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))}>×</button>
        </div>
      ))}
    </div>
  );
}
