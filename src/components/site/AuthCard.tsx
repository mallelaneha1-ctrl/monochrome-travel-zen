import { Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";

const inputClass =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

export function AuthCard({
  title,
  subtitle,
  submitLabel,
  withName = false,
  footer,
}: {
  title: string;
  subtitle: string;
  submitLabel: string;
  withName?: boolean;
  footer: ReactNode;
}) {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", password: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!values.email || !values.password || (withName && !values.name)) {
      setError("Please complete every field to continue.");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface-offwhite">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8">
        <Link to="/" className="font-display text-lg font-bold text-primary">
          TravelGenie
        </Link>
        <Link to="/" className="text-sm text-secondary-foreground transition-colors hover:text-primary">
          Back to site
        </Link>
      </div>

      <div className="flex flex-1 items-center justify-center px-6 pb-24">
        <div className="w-full max-w-md animate-fade-up rounded-2xl border border-border bg-card p-10 shadow-soft">
          <h1 className="text-2xl font-bold text-primary">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>

          {done ? (
            <p className="mt-10 text-sm text-secondary-foreground">
              You're all set. This is a demo form — no account was created.
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              {withName && (
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-primary">
                    Full name
                  </label>
                  <input
                    id="name"
                    className={`mt-2 ${inputClass}`}
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                  />
                </div>
              )}
              <div>
                <label htmlFor="email" className="text-sm font-medium text-primary">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className={`mt-2 ${inputClass}`}
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(e) => setValues({ ...values, email: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="password" className="text-sm font-medium text-primary">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className={`mt-2 ${inputClass}`}
                  placeholder="••••••••"
                  value={values.password}
                  onChange={(e) => setValues({ ...values, password: e.target.value })}
                />
              </div>
              {error && <p className="text-sm text-secondary-foreground">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-full border border-primary bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-secondary-foreground hover:shadow-lift"
              >
                {submitLabel}
              </button>
            </form>
          )}

          <div className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">{footer}</div>
        </div>
      </div>
    </div>
  );
}