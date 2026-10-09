import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, Sparkles, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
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
}: {
  label?: string;
  variant?: "default" | "outline" | "ghost";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} className={className} onClick={() => setOpen(true)}>
        {label}
        <ArrowRight />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <div className="icon-tile">
            <Sparkles />
          </div>
          <DialogTitle>Your next chapter starts here.</DialogTitle>
          <DialogDescription>
            Skillora is in preview. Account creation and personalized AI guidance are not
            available yet — you can explore career roadmaps today, without an account.
          </DialogDescription>
          <div className="flex flex-wrap gap-3 mt-3">
            <Button asChild onClick={() => setOpen(false)}>
              <Link to="/careers">
                Explore career paths <ArrowRight />
              </Link>
            </Button>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Keep exploring
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Header() {
  const [menu, setMenu] = useState(false);
  const [signIn, setSignIn] = useState(false);
  const links = [
    { to: "/" as const, name: "Home" },
    { to: "/careers" as const, name: "Explore Careers" },
    { to: "/skills" as const, name: "Skills" },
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
            <Button
              variant="ghost"
              className="header-signin text-muted-foreground"
              onClick={() => setSignIn(true)}
            >
              Sign In
            </Button>
            <JourneyButton />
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
            <Button
              variant="outline"
              onClick={() => {
                setMenu(false);
                setSignIn(true);
              }}
            >
              Sign In
            </Button>
          </nav>
        )}
      </header>
      <Dialog open={signIn} onOpenChange={setSignIn}>
        <DialogContent>
          <DialogTitle>Sign in is coming soon</DialogTitle>
          <DialogDescription>
            Skillora is currently a frontend preview. No accounts are created or credentials
            collected. Explore the career paths and learning roadmaps while we prepare the full
            experience.
          </DialogDescription>
          <Button asChild onClick={() => setSignIn(false)}>
            <Link to="/careers">
              Explore careers <ArrowRight />
            </Link>
          </Button>
        </DialogContent>
      </Dialog>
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
              From Learning Skills to Landing Jobs.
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
