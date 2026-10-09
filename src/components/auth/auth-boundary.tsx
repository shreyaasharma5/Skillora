import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/components/auth/auth-provider";

/**
 * Authentication should not hide Skillora's public landing page.
 * Only the profile-completion route requires an active session. A missing
 * profile row or an incomplete onboarding flag must never trap a valid user
 * on the login screen or prevent them from reaching the landing page.
 */
export function AuthBoundary({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { user, loading, configured } = useAuth();

  useEffect(() => {
    if (loading) return;

    if (pathname === "/complete-profile") {
      if (!configured || !user) window.location.replace("/auth");
      return;
    }

    if (pathname === "/auth" && user) {
      window.location.replace("/");
    }
  }, [pathname, user, loading, configured]);

  // Public marketing pages (including /) remain accessible regardless of auth
  // or profile state. The profile form itself handles its own session guard.
  return <>{children}</>;
}
