import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, Sparkles, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/auth/auth-provider";
import { UserRound, LogOut } from "lucide-react";
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Skillora home">
      <img src="/skillora-mark.png" className="brand-mark" alt="" aria-hidden="true" />
      <span>
        Skillora<span className="text-primary">.</span>
      </span>
    </Link>
  );
}
export function JourneyButton({
  label = "Get Started Free",
  variant = "default",
  className = "",
}: { label?: string; variant?: "default" | "outline" | "ghost"; className?: string }) {
  const { user } = useAuth();
  const handleClick = () => {
    // CTAs must respect the current auth state: signed-in users go to their
    // profile, while signed-out visitors go to account creation.
    window.location.href = user ? "/placement-prep" : "/auth?mode=signup";
  };
  return <Button variant={variant} className={className} onClick={handleClick}>
    {user ? "Start Placement Prep" : label}<ArrowRight />
  </Button>;
}
export function Header() {
  const [menu, setMenu] = useState(false);
  const { user, profile, signOut } = useAuth();
  const displayName = profile?.full_name || user?.user_metadata?.["full_name"] || user?.email?.split("@")[0] || "My Profile";
  const handleSignOut = async () => {
    await signOut();
    window.location.replace("/auth?mode=signin");
  };
  const links = [
    { to: "/" as const, name: "Home" },
    { to: "/skills" as const, name: "Skills" },
    { to: "/careers" as const, name: "Explore Careers" },
    { to: "/jobs" as const, name: "Jobs" },
    { to: "/placement-prep" as const, name: "Placement Prep" },
  ];
  return (
    <>
      <header className="site-header">
        <div className="site-container header-inner">
          <Brand />
          <nav className="nav-links" aria-label="Main navigation">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="nav-link"
                activeProps={{ className: "active" }}
                activeOptions={{ exact: true }}
              >
                {l.name}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            {user ? (
              <>
                <Button variant="ghost" className="header-signin text-muted-foreground" onClick={() => { window.location.href = "/complete-profile"; }}>
                  <UserRound size={16} /> {displayName}
                </Button>
                <Button variant="outline" onClick={handleSignOut}>
                  <LogOut size={16} /> Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" className="header-signin text-muted-foreground" onClick={() => { window.location.href = "/auth?mode=signin"; }}>
                  Sign In
                </Button>
                <JourneyButton />
              </>
            )}
            <Button
              className="mobile-menu-button"
              variant="ghost"
              size="icon"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {links.map((l) => (
              <Link to={l.to} key={l.to} className="nav-link" onClick={() => setMenu(false)}>
                {l.name}
              </Link>
            ))}
            {user ? (
              <>
                <Button variant="outline" onClick={() => { setMenu(false); window.location.href = "/complete-profile"; }}><UserRound size={16} /> {displayName}</Button>
                <Button variant="outline" onClick={() => { setMenu(false); void handleSignOut(); }}><LogOut size={16} /> Sign Out</Button>
              </>
            ) : (
              <Button variant="outline" onClick={() => { setMenu(false); window.location.href = "/auth?mode=signin"; }}>Sign In</Button>
            )}
          </nav>
        )}
      </header>
    </>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="section-kicker">
        <Sparkles /> YOUR NEXT CHAPTER
      </div>
      <h2>Your Career Starts With One Step.</h2>
      <p>You don't need to have it all figured out. You just need a direction.</p>
      <JourneyButton className="mt-7 h-11 px-6" />
      <div className="hero-reassurance">
        <span>
          <Check />
          Free to explore
        </span>
        <span>
          <Check />
          Built for your journey
        </span>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="site-container">
        <div className="footer-main">
          <div>
            <Brand />
            <p className="footer-description">
              Skillora.
              <br />A clearer path from where you are to where you want to be.
            </p>
            <p className="mt-4 text-[10px] text-muted-foreground">
              Built for India's next generation of tech talent.
            </p>
          </div>
          <div>
            <h4>Platform</h4>
            <div className="footer-links">
              <Link to="/careers">Explore Careers</Link>
              <Link to="/skills">Learning Resources</Link>
              <Link to="/jobs">Jobs & Opportunities</Link>
              <Link to="/placement-prep">Placement Prep</Link>
            </div>
          </div>
          <div>
            <h4>Skillora</h4>
            <div className="footer-links">
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/careers">Career Roadmaps</Link>
            </div>
          </div>
          <div>
            <h4>Legal</h4>
            <div className="footer-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Use</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Skillora. All rights reserved.</span>
          <span>Made with purpose. Built for possibilities.</span>
          <span>Product preview · Integrations coming soon</span>
        </div>
      </div>
    </footer>
  );
}
