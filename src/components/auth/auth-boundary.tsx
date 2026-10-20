import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/components/auth/auth-provider";

/** Require an authenticated session before entering the Skillora experience. */
export function AuthBoundary({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { user, loading, configured } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (pathname === "/auth") {
      // Keep the auth screen stable. If a valid session already exists, the
      // user is authenticated; the form itself can still be used to sign in
      // with another account or explicitly navigate to the product.
      return;
    }
    // Legal pages remain available before account creation. All product pages
    // redirect to the sign-in/sign-up screen until Supabase confirms a session.
    if (!user && pathname !== "/privacy" && pathname !== "/terms") {
      window.location.replace("/auth?mode=signup");
    }
    if (pathname === "/complete-profile" && (!configured || !user)) {
      window.location.replace("/auth?mode=signin");
    }
  }, [pathname, user, loading, configured]);

  if (loading && pathname !== "/auth") {
    return <div className="auth-loading-screen" role="status" aria-label="Checking your session"><span className="auth-loading-mark">S</span><span>Preparing your Skillora workspace…</span></div>;
  }
  if (!user && pathname !== "/auth" && pathname !== "/privacy" && pathname !== "/terms") return null;
  return <>{children}</>;
}
