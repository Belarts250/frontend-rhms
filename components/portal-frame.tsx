"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { PortalProvider, usePortal } from "./portal-context";
import { AuthGate, PasswordChangeGate } from "./auth-gate";
import { AppShell } from "./app-shell";
import { PortalOverlays } from "./portal-overlays";

type PortalRole = "student" | "teacher" | "evaluator" | "admin";
type AuthView = "login" | "signup";

type PortalFrameProps = {
  role?: PortalRole;
  auth?: AuthView;
  initialPage?: string;
};

function PortalFrameContent() {
  const { isAuthenticated, isAuthReady, mustChangePassword, currentUser } = usePortal();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthReady) return;
    if (!isAuthenticated && pathname !== "/login") {
      router.replace("/login");
    } else if (isAuthenticated && !mustChangePassword && pathname !== `/${currentUser.role}` &&
        !(currentUser.role === "admin" && pathname === "/admin/access")) {
      router.replace(`/${currentUser.role}`);
    }
  }, [currentUser.role, isAuthenticated, isAuthReady, mustChangePassword, pathname, router]);

  if (!isAuthReady) return null;

  if (!isAuthenticated) {
    return (
      <>
        <AuthGate />
        <PortalOverlays />
      </>
    );
  }

  return mustChangePassword ? <PasswordChangeGate /> : <AppShell />;
}

/**
 * Faithful React port of the portal.
 * Uses native JSX components and reactive state instead of raw HTML innerHTML.
 */
export function PortalFrame({ initialPage }: PortalFrameProps) {
  return (
    <PortalProvider initialPage={initialPage}>
      <PortalFrameContent />
    </PortalProvider>
  );
}
