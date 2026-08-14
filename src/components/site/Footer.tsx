import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-lg font-bold">TravelGenie</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-primary-foreground/60">
              Your journey starts with AI. Precise, personal itineraries built in seconds.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50">Product</p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link to="/" className="text-primary-foreground/60 transition-colors hover:text-primary-foreground">
                Home
              </Link>
              <Link to="/about" className="text-primary-foreground/60 transition-colors hover:text-primary-foreground">
                About
              </Link>
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary-foreground/50">Company</p>
            <div className="mt-4 flex flex-col gap-3 text-sm">
              <Link to="/contact" className="text-primary-foreground/60 transition-colors hover:text-primary-foreground">
                Contact
              </Link>
              <Link to="/sign-in" className="text-primary-foreground/60 transition-colors hover:text-primary-foreground">
                Sign In
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-14 border-t border-primary-foreground/15 pt-6 text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} TravelGenie. All rights reserved.
        </div>
      </div>
    </footer>
  );
}