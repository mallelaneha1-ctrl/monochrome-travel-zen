import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, Sparkles, Map, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import heroImage from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TravelGenie — Your journey starts with AI" },
      {
        name: "description",
        content:
          "TravelGenie builds precise, personal travel itineraries with AI. Minimal, fast, effortless planning.",
      },
      { property: "og:title", content: "TravelGenie — Your journey starts with AI" },
      {
        property: "og:description",
        content: "TravelGenie builds precise, personal travel itineraries with AI. Minimal, fast, effortless planning.",
      },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Sparkles,
    title: "AI itineraries",
    body: "Describe the trip in plain words. TravelGenie composes a day-by-day plan that fits your pace.",
  },
  {
    icon: Map,
    title: "Routes that make sense",
    body: "Stops are ordered by geography and timing, so no day is wasted crossing the city twice.",
  },
  {
    icon: Compass,
    title: "Local depth",
    body: "Beyond the obvious. Quiet neighbourhoods, timed reservations, and the walk in between.",
  },
  {
    icon: ShieldCheck,
    title: "Always adaptable",
    body: "Change a date, a budget, or a mood — the plan rebuilds around it in seconds.",
  },
];

const steps = [
  { n: "01", title: "Tell us about your trip", body: "Dates, destination, budget, and the way you like to travel." },
  { n: "02", title: "Let AI plan", body: "TravelGenie drafts a complete itinerary with routing and timing." },
  { n: "03", title: "Discover your options", body: "Swap stays, restaurants, and detours until the plan is yours." },
  { n: "04", title: "Enjoy your journey", body: "Take the plan with you, offline, day by day." },
];

function Index() {
  return (
    <SiteLayout>
      <section className="border-b border-border bg-surface-offwhite">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 md:py-32 lg:grid-cols-2">
          <div className="animate-fade-up">
            <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
              AI travel planning
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.05] text-primary md:text-6xl">
              Your journey starts with TravelGenie.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-secondary-foreground">
              Describe where you want to go. TravelGenie turns it into a considered,
              day-by-day itinerary — precise, personal, and ready in seconds.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/sign-up"
                className="rounded-full border border-primary bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary-foreground hover:shadow-lift"
              >
                Start Planning
              </Link>
              <Link
                to="/about"
                className="rounded-full border border-primary bg-background px-7 py-3 text-sm font-medium text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
              >
                Explore TravelGenie
              </Link>
            </div>
          </div>

          <div className="animate-fade-in overflow-hidden rounded-2xl border border-border shadow-soft">
            <img
              src={heroImage}
              alt="Black and white travel photography of a traveller on a coastal terrace"
              width={1408}
              height={1008}
              className="img-mono h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface-light">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="max-w-xl text-3xl font-bold text-primary md:text-4xl">
            Built for travellers who want the details right.
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <article
                key={f.title}
                className="group rounded-2xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-lift"
              >
                <f.icon className="size-6 text-primary" strokeWidth={1.5} />
                <h3 className="mt-6 text-lg font-semibold text-primary">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">How TravelGenie works</h2>
          <div className="mt-14 divide-y divide-border border-y border-border">
            {steps.map((s) => (
              <div key={s.n} className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline">
                <span className="font-display text-sm font-medium tracking-widest text-primary md:col-span-2">
                  {s.n}
                </span>
                <h3 className="text-xl font-semibold text-primary md:col-span-4">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground md:col-span-6">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-surface-offwhite">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Plan your next journey tonight.
          </h2>
          <p className="mt-4 text-secondary-foreground">
            Free to start. No credit card. One conversation away from a full itinerary.
          </p>
          <Link
            to="/sign-up"
            className="mt-10 inline-block rounded-full border border-primary bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary-foreground hover:shadow-lift"
          >
            Start Planning
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
