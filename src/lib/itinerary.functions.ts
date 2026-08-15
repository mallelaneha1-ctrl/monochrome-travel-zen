import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { itineraryInputSchema } from "./itinerary.shared";
import type { ItineraryPlan } from "./itinerary.shared";

export const generateItinerary = createServerFn({ method: "POST" })
  .inputValidator((input) => itineraryInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { generatePlan } = await import("./itinerary.server");
    return { plan: await generatePlan(data) };
  });

export const saveItinerary = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { input: unknown; plan: ItineraryPlan }) => ({
    input: itineraryInputSchema.parse(input.input),
    plan: input.plan,
  }))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("itineraries").insert({
      user_id: context.userId,
      destination: data.input.destination,
      days: data.input.days,
      budget: data.input.budget,
      travel_type: data.input.travelType,
      interests: data.input.interests,
      plan: data.plan as unknown as never,
    });
    if (error) throw new Error(error.message);
    return { ok: true };
  });
