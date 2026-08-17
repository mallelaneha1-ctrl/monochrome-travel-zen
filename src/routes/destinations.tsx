import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Compass, CalendarRange, Wallet, Clock, MapPin } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { findDestinations } from "@/lib/destinations.functions";
import {
  DEST_INTERESTS,
  DEST_TRAVEL_TYPES,
  WEATHER_OPTIONS,
  type DestinationResult,
} from "@/lib/destinations.shared";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Personalized Destination Picker — TravelGenie" },
      {
        name: "description",
        content:
          "Tell TravelGenie your budget, dates, weather and interests. Our AI recommends the destinations that fit you best.",
      },
      { property: "og:title", content: "Personalized Destination Picker — TravelGenie" },
      {
        property: "og:description",
        content: "AI-matched travel destinations based on your budget, weather and interests.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DestinationPicker,
});

const inputClass =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

const labelClass = "mb-2 block text-xs uppercase tracking-wide text-muted-foreground";

function Meta({ icon: Icon, label, value }: { icon: typeof Wallet; label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="rounded-xl border border-border bg-muted p-4">
      <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
        <Icon className="size-3.5" /> {label}
      </p>
      <p className="mt-1 text-sm text-primary">{value}</p>
    </div>
  );
}

function DestinationPicker() {
  const find = useServerFn(findDestinations);

  const [origin, setOrigin] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState(5);
  const [travelType, setTravelType] = useState<(typeof DEST_TRAVEL_TYPES)[number]>("Solo");
  const [weather, setWeather] = useState<(typeof WEATHER_OPTIONS)[number]>("Warm");
  const [interests, setInterests] = useState<string[]>(["Food"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<DestinationResult | null>(null);

  function toggleInterest(value: string) {
    setInterests((prev) =>
      prev.includes(value) ? prev.filter((i) => i !== value) : [...prev, value],
    );
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const from = origin.trim();
    const spend = budget.trim();
    if (!from || !spend) {
      setError("Please add a starting location and a budget.");
      return;
    }
    if (interests.length === 0) {
      setError("Pick at least one interest.");
      return;
    }
    setError("");
    setResult(null);
    setLoading(true);
    try {
      const res = await find({
        data: {
          origin: from,
          budget: spend,
          days,
          travelType,
          weather,
          interests: interests as (typeof DEST_INTERESTS)[number][],
        },
      });
      setResult(res.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SiteLayout>
      <section className="border-b border-border bg-surface-offwhite">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Personalized Destination Picker
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-primary md:text-5xl">
            Not sure where to go? We'll narrow it down.
          </h1>
          <p className="mt-4 max-w-xl text-secondary-foreground">
            Share your budget, weather preference and interests — the AI matches you to a short list
            of destinations worth the flight.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[380px_1fr]">
        <form
          onSubmit={onSubmit}
          className="h-fit animate-fade-up rounded-2xl border border-border bg-card p-8 shadow-soft"
        >
          <div>
            <label className={labelClass} htmlFor="origin">Starting location</label>
            <input
              id="origin"
              className={inputClass}
              placeholder="Mumbai, India"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="dest-budget">Budget</label>
              <input
                id="dest-budget"
                className={inputClass}
                placeholder="$1500"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="dest-days">Days</label>
              <input
                id="dest-days"
                type="number"
                min={1}
                max={60}
                className={inputClass}
                value={days}
                onChange={(e) => setDays(Math.min(60, Math.max(1, Number(e.target.value) || 1)))}
              />
            </div>
          </div>

          <div className="mt-6">
            <span className={labelClass}>Travel type</span>
            <div className="grid grid-cols-2 gap-2">
              {DEST_TRAVEL_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTravelType(t)}
                  className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
                    travelType === t
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-secondary-foreground hover:bg-muted"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <span className={labelClass}>Preferred weather</span>
            <div className="flex flex-wrap gap-2">
              {WEATHER_OPTIONS.map((w) => (
                <button
                  key={w}
                  type="button"
                  aria-pressed={weather === w}
                  onClick={() => setWeather(w)}
                  className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
                    weather === w
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-secondary-foreground hover:bg-muted"
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <span className={labelClass}>Interests</span>
            <div className="flex flex-wrap gap-2">
              {DEST_INTERESTS.map((i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={interests.includes(i)}
                  onClick={() => toggleInterest(i)}
                  className={`rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
                    interests.includes(i)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-secondary-foreground hover:bg-muted"
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="mt-6 text-sm text-secondary-foreground">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-full border border-primary bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-secondary-foreground hover:shadow-lift disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Compass className="size-4" />
            {loading ? "Searching…" : "Find My Destinations"}
          </button>
        </form>

        <div>
          {loading && (
            <div className="space-y-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-48 animate-pulse rounded-2xl border border-border bg-muted" />
              ))}
              <p className="text-sm text-muted-foreground">Matching destinations to your taste…</p>
            </div>
          )}

          {!loading && !result && (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <p className="font-display text-lg text-primary">Your matches appear here</p>
              <p className="mt-2 text-sm text-secondary-foreground">
                Fill in your preferences and press Find My Destinations.
              </p>
            </div>
          )}

          {!loading && result && (
            <div className="animate-fade-up space-y-6">
              {result.summary && (
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <p className="text-sm leading-relaxed text-secondary-foreground">{result.summary}</p>
                </div>
              )}

              {result.destinations.map((d, idx) => (
                <article
                  key={`${d.name}-${idx}`}
                  className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift md:p-8"
                >
                  <header className="flex flex-wrap items-baseline gap-3">
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-xl font-bold text-primary">{d.name}</h2>
                    {d.country && (
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="size-3.5" /> {d.country}
                      </span>
                    )}
                  </header>

                  {d.why && (
                    <p className="mt-4 text-sm leading-relaxed text-secondary-foreground">{d.why}</p>
                  )}

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <Meta icon={Wallet} label="Estimated budget" value={d.estimatedBudget} />
                    <Meta icon={CalendarRange} label="Best time to visit" value={d.bestTimeToVisit} />
                    <Meta icon={Clock} label="Recommended days" value={d.recommendedDays} />
                  </div>

                  {d.topExperiences?.length > 0 && (
                    <div className="mt-5 border-t border-border pt-5">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">
                        Top experiences
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-secondary-foreground">
                        {d.topExperiences.map((x) => (
                          <li key={x}>· {x}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
