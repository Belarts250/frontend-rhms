import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const token = (await cookies()).get("rca_auth_token")?.value;
  if (token) {
    const base = (process.env.AUTH_SERVICE_URL || "http://localhost:8081").replace(/\/$/, "");
    try {
      await fetch(`${base}/api/auth/logout`, {
        method: "POST", headers: { Authorization: `Bearer ${token}` }, cache: "no-store",
      });
    } catch {
      // Always clear the browser session, including when the auth service is offline.
    }
  }
  const response = NextResponse.json({ success: true });
  response.cookies.delete("rca_auth_token");
  return response;
}
