import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useSession } from "@/hooks/useSession";

const links = [
  { to: "/", label: "Home" },
  { to: "/itinerary", label: "AI Planner" },
  { to: "/destinations", label: "Destinations" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, loading } = useSession();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="font-display text-lg font-bold tracking-tight text-primary">
          TravelGenie
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="text-sm text-secondary-foreground transition-colors hover:text-primary [&.active]:font-medium [&.active]:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          {loading ? (
            <span className="h-8 w-28 animate-pulse rounded-full bg-muted" />
          ) : user ? (
            <Link
              to="/dashboard"
              className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-secondary-foreground"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/sign-in"
                className="text-sm text-secondary-foreground transition-colors hover:text-primary"
              >
                Sign In
              </Link>
              <Link
                to="/sign-up"
                className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-secondary-foreground"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="text-primary md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {[
              ...links,
              ...(user
                ? [{ to: "/dashboard", label: "Dashboard" }]
                : [
                    { to: "/sign-in", label: "Sign In" },
                    { to: "/sign-up", label: "Get Started" },
                  ]),
            ].map(
              (l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="text-sm text-secondary-foreground transition-colors hover:text-primary [&.active]:text-primary"
                >
                  {l.label}
                </Link>
              ),
            )}
          </div>
        </div>
      )}
    </header>
  );
}