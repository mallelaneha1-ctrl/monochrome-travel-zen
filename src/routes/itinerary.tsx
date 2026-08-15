import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Sun, Sunset, Moon, Utensils, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useSession } from "@/hooks/useSession";
import { generateItinerary, saveItinerary } from "@/lib/itinerary.functions";
import {
  INTERESTS,
  TRAVEL_TYPES,
  type ItineraryPlan,
  type ItinerarySlot,
} from "@/lib/itinerary.shared";

export const Route = createFileRoute("/itinerary")({
  head: () => ({
    meta: [
      { title: "AI Itinerary Builder — TravelGenie" },
      {
        name: "description",
        content:
          "Enter your destination, days, budget and interests. TravelGenie's AI builds a day-by-day travel itinerary in seconds.",
      },
      { property: "og:title", content: "AI Itinerary Builder — TravelGenie" },
      {
        property: "og:description",
        content: "Generate a personalised day-by-day travel plan with TravelGenie AI.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ItineraryBuilder;
});

const inputClass =
  "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground transition-all duration-200 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

const labelClass = "mb-2 block text-xs uppercase tracking-wide text-muted-foreground";

function SlotRow({
  icon: Icon,
  label,
  slot,
}: {
  icon: typeof Sun;
  label: string;
  slot?: ItinerarySlot;
}) {
  if (!slot) return null;
  return (
    <div className="flex gap-4 border-t border-border py-4 first:border-t-0 first:pt-0">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-muted">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="mt-1 font-medium text-primary">
          {slot.activity}
          {slot.place ? <span className="text-secondary-foreground"> · {slot.place}</span> : null}
        </p>
        {slot.details && (
          <p className="mt-1 text-sm leading-relaxed text-secondary-foreground">{slot.details}</p>
        )}
      </div>
    </div>
  );
}

function ItineraryBuilder() {
  const { user } = useSession();
  const generate = useServerFn(generateItinerary);
  const save = useServerFn(saveItinerary);

  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState("");
  const [travelType, setTravelType] = useState<(typeof TRAVEL_TYPES)[number]>("Solo");
  const [interests, setInterests] = useState<string[]>(["Food"]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [plan, setPlan] = useState<ItineraryPlan | null>(null);
  const [saved, setSaved] = useState(false);

  function toggleInterest(value: string) {
    setInterests((prev) =>
      prev.includes(value) ? prev.filter((i) => i !== value) : [...prev, value],
    );
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const dest = destination.trim();
    const spend = budget.trim();
    if (!dest || !spend) {
      setError("Please add a destination and a budget.");
      return;
    }
    if (interests.length === 0) {
      setError("Pick at least one interest.");
      return;
    }
    setError("");
    setSaved(false);
    setPlan(null);
    setLoading(true);
    const payload = {
      destination: dest,
      days,
      budget: spend,
      travelType,
      interests: interests as (typeof INTERESTS)[number][],
    };
    try {
      const result = await generate({ data: payload });
      setPlan(result.plan);
      if (user) {
        try {
          await save({ data: { input: payload, plan: result.plan } });
          setSaved(true);
        } catch {
          /* saving is optional; the plan is already shown */
        }
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <SiteLayout>
      <section className="border-b border-border bg-surface-offwhite">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">AI Itinerary Builder</p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-primary md:text-5xl">
            Tell us the trip. We'll write the days.
          </h1>
          <p className="mt-4 max-w-xl text-secondary-foreground">
            A personalised, hour-aware plan with places to see and food worth the detour.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[380px_1fr]">
        <form
          onSubmit={onSubmit}
          className="h-fit animate-fade-up rounded-2xl border border-border bg-card p-8 shadow-soft"
        >
          <div>
            <label className={labelClass} htmlFor="destination">Destination</label>
            <input
              id="destination"
              className={inputClass}
              placeholder="Lisbon, Portugal"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="days">Days</label>
              <input
                id="days"
                type="number"
                min={1}
                max={14}
                className={inputClass}
                value={days}
                onChange={(e) => setDays(Math.min(14, Math.max(1, Number(e.target.value) || 1)))}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="budget">Budget</label>
              <input
                id="budget"
                className={inputClass}
                placeholder="$1200"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-6">
            <span className={labelClass}>Travel type</span>
            <div className="grid grid-cols-2 gap-2">
              {TRAVEL_TYPES.map((t) => (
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
            <span className={labelClass}>Interests</span>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((i) => (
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
            <Sparkles className="size-4" />
            {loading ? "Generating…" : "Generate My Itinerary"}
          </button>
          {!user && (
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Sign in to save your itineraries.
            </p>
          )}
          {saved && (
            <p className="mt-3 text-center text-xs text-muted-foreground">Saved to your account.</p>
          )}
        </form>

        <div>
          {loading && (
            <div className="space-y-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-40 animate-pulse rounded-2xl border border-border bg-muted"
                />
              ))}
              <p className="text-sm text-muted-foreground">Composing your day-by-day plan…</p>
            </div>
          )}

          {!loading && !plan && (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <p className="font-display text-lg text-primary">Your itinerary appears here</p>
              <p className="mt-2 text-sm text-secondary-foreground">
                Fill in the trip details and press Generate My Itinerary.
              </p>
            </div>
          )}

          {!loading && plan && (
            <div className="animate-fade-up space-y-6">
              {plan.summary && (
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <h2 className="font-display text-xl font-bold text-primary">
                    {destination} · {days} {days === 1 ? "day" : "days"}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-secondary-foreground">{plan.summary}</p>
                </div>
              )}

              {plan.days.map((d, idx) => (
                <article
                  key={d.day ?? idx}
                  className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift md:p-8"
                >
                  <header className="mb-5 flex flex-wrap items-baseline gap-3">
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                      Day {d.day ?? idx + 1}
                    </span>
                    <h3 className="font-display text-lg font-bold text-primary">{d.title}</h3>
                  </header>

                  <SlotRow icon={Sun} label="Morning" slot={d.morning} />
                  <SlotRow icon={Sunset} label="Afternoon" slot={d.afternoon} />
                  <SlotRow icon={Moon} label="Evening" slot={d.evening} />

                  {d.food?.length > 0 && (
                    <div className="mt-5 rounded-xl border border-border bg-muted p-4">
                      <p className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
                        <Utensils className="size-3.5" /> Food suggestions
                      </p>
                      <ul className="mt-2 space-y-1 text-sm text-secondary-foreground">
                        {d.food.map((f) => (
                          <li key={f}>· {f}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              ))}

              {plan.tips.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">Good to know</p>
                  <ul className="mt-3 space-y-2 text-sm text-secondary-foreground">
                    {plan.tips.map((t) => (
                      <li key={t}>· {t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
