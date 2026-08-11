import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import aboutImage from "@/assets/about.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About TravelGenie — AI travel, minimally designed" },
      {
        name: "description",
        content:
          "Why TravelGenie exists: calm, precise AI travel planning without the noise of endless tabs.",
      },
      { property: "og:title", content: "About TravelGenie" },
      { property: "og:description", content: "Calm, precise AI travel planning without the noise." },
    ],
  }),
  component: About,
});

const values = [
  { title: "Precision", body: "A plan is only useful if the timing, distance, and order hold up in real life." },
  { title: "Restraint", body: "We show what matters for the next decision, and nothing else." },
  { title: "Taste", body: "Recommendations that read like a well-travelled friend, not a listicle." },
];

function About() {
  return (
    <SiteLayout>
      <section className="border-b border-border bg-surface-offwhite">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">About</p>
          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight text-primary md:text-6xl">
            Travel planning should feel like clarity, not research.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-secondary-foreground">
            TravelGenie began with a simple frustration: twenty open tabs, three spreadsheets,
            and still no plan. We built an AI that thinks the way a good travel planner does —
            geography first, timing second, taste throughout.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-2xl border border-border shadow-soft">
            <img
              src={aboutImage}
              alt="Monochrome modern architecture in a city"
              loading="lazy"
              width={1200}
              height={900}
              className="img-mono h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-primary md:text-4xl">What we're building</h2>
            <p className="mt-6 leading-relaxed text-secondary-foreground">
              A planning surface that gets out of the way. You describe the trip in your own
              words; TravelGenie handles the structure — routing, pacing, reservations, and the
              small decisions that quietly make or break a week away.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              No badges, no gamification, no infinite feed. Just a plan you'd actually follow.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-light">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">What we value</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <article
                key={v.title}
                className="rounded-2xl border border-border bg-primary p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <h3 className="text-lg font-semibold text-primary-foreground">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/60">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}