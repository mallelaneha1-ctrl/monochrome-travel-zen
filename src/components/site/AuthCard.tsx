import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";

const inputClass =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1a6.2 6.2 0 1 1 0-12.4c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3 14.7 2 12 2a10 10 0 1 0 0 20c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.3-.2-2H12Z" />
    </svg>
  );
}

export function AuthCard({
  title,
  subtitle,
  submitLabel,
  withName = false,
  mode,
  footer,
}: {
  title: string;
  subtitle: string;
  submitLabel: string;
  withName?: boolean;
  mode: "signin" | "signup";
  footer: ReactNode;
}) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [values, setValues] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/dashboard", replace: true });
    });
  }, [navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!values.email || !values.password || (withName && !values.name)) {
      setError("Please complete every field to continue.");
      return;
    }
    setError("");
    setNotice("");
    setLoading(true);
    try {
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: values.email,
          password: values.password,
          options: {
            emailRedirectTo: `${window.location.origin}/dashboard`,
            data: { full_name: values.name },
          },
        });
        if (signUpError) throw signUpError;
        if (!data.session) {
          setNotice("Check your email to confirm your account, then sign in.");
          return;
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: values.email,
          password: values.password,
        });
        if (signInError) throw signInError;
      }
      navigate({ to: "/dashboard", replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const onGoogle = async () => {
    setError("");
    setNotice("");
    setGoogleLoading(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      setError("Google sign-in failed. Please try again.");
      setGoogleLoading(false);
      return;
    }
    if (result.redirected) return;
    navigate({ to: "/dashboard", replace: true });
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

          <button
            type="button"
            onClick={onGoogle}
            disabled={googleLoading}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-primary transition-all duration-300 hover:bg-muted hover:shadow-lift disabled:opacity-60"
          >
            <GoogleMark />
            {googleLoading
              ? "Connecting…"
              : mode === "signup"
                ? "Sign Up with Google"
                : "Continue with Google"}
          </button>

          <div className="my-6 flex items-center gap-4">
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs uppercase tracking-wide text-muted-foreground">or</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          {notice ? (
            <p className="text-sm text-secondary-foreground">{notice}</p>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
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
                disabled={loading}
                className="w-full rounded-full border border-primary bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-secondary-foreground hover:shadow-lift disabled:opacity-60"
              >
                {loading ? "Please wait…" : submitLabel}
              </button>
            </form>
          )}

          <div className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">{footer}</div>
        </div>
      </div>
    </div>
  );
}