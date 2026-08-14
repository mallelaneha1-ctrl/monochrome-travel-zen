import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteLayout } from "@/components/site/SiteLayout";
import { submitContactMessage } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact TravelGenie — Let's connect" },
      {
        name: "description",
        content: "Questions, partnerships, or press? Send the TravelGenie team a message.",
      },
      { property: "og:title", content: "Contact TravelGenie" },
      { property: "og:description", content: "Send the TravelGenie team a message." },
    ],
  }),
  component: Contact,
});

const inputClass =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const sendMessage = useServerFn(submitContactMessage);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError("Please complete every field before sending.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      await sendMessage({ data: { name, email, message } });
      setSent(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteLayout>
      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Contact</p>
            <h1 className="mt-6 text-4xl font-bold leading-tight text-primary md:text-5xl">
              Let's connect.
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-secondary-foreground">
              Whether it's a question, a partnership, or feedback on a plan TravelGenie made —
              we read everything.
            </p>
            <dl className="mt-12 space-y-6 border-t border-border pt-8 text-sm">
              <div>
                <dt className="text-muted-foreground">Email</dt>
                <dd className="mt-1 text-primary">hello@travelgenie.app</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Press</dt>
                <dd className="mt-1 text-primary">press@travelgenie.app</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
            {sent ? (
              <div className="py-12 text-center">
                <h2 className="text-xl font-semibold text-primary">Message sent</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  Thanks, {form.name}. We'll reply to {form.email} shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-primary">
                    Name
                  </label>
                  <input
                    id="name"
                    className={`mt-2 ${inputClass}`}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-primary">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={`mt-2 ${inputClass}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium text-primary">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className={`mt-2 resize-none ${inputClass}`}
                    placeholder="Tell us what you need"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                {error && <p className="text-sm text-secondary-foreground">{error}</p>}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full border border-primary bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-secondary-foreground hover:shadow-lift disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}