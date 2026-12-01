const isDevelopment = process.env.NODE_ENV === "development";
const developmentTokenKey = "rca_dev_auth_token";
const developmentAuthService = (process.env.NEXT_PUBLIC_GATEWAY_URL || "http://localhost:8080").replace(/\/$/, "");

function reportRequestFailure(response: Response) {
  if (typeof window === "undefined" || response.ok) return;
  // These optional resources return 404 before an event, team, or result exists.
  if (response.status === 404 && /\/api\/(events\/current|teams\/mine|results\/mine)(\?|$)/.test(response.url)) return;
  void response.clone().json().catch(() => null).then((payload: { message?: unknown } | null) => {
    const message = typeof payload?.message === "string" && payload.message.trim()
      ? payload.message
      : response.status === 401 ? "Your sign-in details are incorrect or your session has expired."
        : response.status === 403 ? "You do not have permission to perform this action."
          : response.status >= 500 ? "The service encountered an error. Please try again shortly."
            : `The request could not be completed (${response.status}).`;
    window.dispatchEvent(new CustomEvent("rca:error-toast", { detail: { title: "Request failed", message } }));
  });
}

async function requestWithErrorToast(input: RequestInfo | URL, init: RequestInit, showFailureToast = true) {
  try {
    const response = await fetch(input, init);
    if (showFailureToast) reportRequestFailure(response);
    return response;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    if (showFailureToast && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("rca:error-toast", { detail: { title: "Service unavailable", message: "We could not reach the service. Check your connection and try again." } }));
    }
    throw error;
  }
}

export function hasExistingAuthSession() {
  return !isDevelopment || window.localStorage.getItem(developmentTokenKey) !== null;
}

type AuthEndpoint = "login" | "verifyOtp" | "me" | "password";

function urlFor(endpoint: AuthEndpoint) {
  if (isDevelopment) {
    const paths: Record<AuthEndpoint, string> = {
      login: "/api/auth/login",
      verifyOtp: "/api/auth/verify-otp",
      me: "/api/auth/me",
      password: "/api/auth/set-password",
    };
    return `${developmentAuthService}${paths[endpoint]}`;
  }

  const paths: Record<AuthEndpoint, string> = {
    login: "/api/auth/login",
    verifyOtp: "/api/auth/verify-otp",
    me: "/api/auth/me",
    password: "/api/auth/password",
  };
  return paths[endpoint];
}

export async function authRequest(endpoint: Exclude<AuthEndpoint, "login">, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  if (isDevelopment) {
    const token = window.localStorage.getItem(developmentTokenKey);
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  return requestWithErrorToast(urlFor(endpoint), { ...init, headers, cache: "no-store" });
}

/**
 * Calls a gateway route while preserving the locally stored development token.
 * Dashboard data is owned by several backend services, so it cannot use the
 * auth-only request helper above.
 */
export async function gatewayRequest(path: string, init: RequestInit & { suppressErrorToast?: boolean } = {}) {
  const { suppressErrorToast = false, ...requestInit } = init;
  const headers = new Headers(requestInit.headers);
  if (isDevelopment) {
    const token = window.localStorage.getItem(developmentTokenKey);
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = isDevelopment ? `${developmentAuthService}${normalizedPath}` : normalizedPath;
  return requestWithErrorToast(url, { ...requestInit, headers, cache: "no-store" }, !suppressErrorToast);
}

export async function authAdminRequest(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  if (isDevelopment) {
    const token = window.localStorage.getItem(developmentTokenKey);
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  const baseUrl = isDevelopment ? developmentAuthService : "";
  return requestWithErrorToast(`${baseUrl}/api/admin${path}`, { ...init, headers, cache: "no-store" });
}

export async function loginRequest(email: string, password: string) {
  const response = await requestWithErrorToast(urlFor("login"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  }, false);

  if (isDevelopment && response.ok) {
    const result: { token?: unknown; mustChangePassword?: unknown } = await response.clone().json();
    if (typeof result.token === "string") window.localStorage.setItem(developmentTokenKey, result.token);
  }
  return response;
}

export async function verifyOtpRequest(challengeId: string, code: string) {
  const response = await requestWithErrorToast(urlFor("verifyOtp"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ challengeId, code }), cache: "no-store" }, false);
  if (isDevelopment && response.ok) {
    const result: { token?: unknown } = await response.clone().json();
    if (typeof result.token !== "string") throw new Error("Authentication service returned an invalid response.");
    window.localStorage.setItem(developmentTokenKey, result.token);
  }
  return response;
}

export function logoutRequest() {
  if (isDevelopment) {
    const token = window.localStorage.getItem(developmentTokenKey);
    window.localStorage.removeItem(developmentTokenKey);
    if (!token) return Promise.resolve();
    return fetch(`${developmentAuthService}/api/auth/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    }).then(() => undefined);
  }
  return fetch("/api/auth/logout", { method: "POST" }).then(() => undefined);
}
