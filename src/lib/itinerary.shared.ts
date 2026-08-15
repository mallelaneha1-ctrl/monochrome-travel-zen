import { z } from "zod";

export const TRAVEL_TYPES = ["Solo", "Couple", "Family", "Friends"] as const;
export const INTERESTS = [
  "Food",
  "Beaches",
  "Shopping",
  "Adventure",
  "Culture",
  "Sightseeing",
] as const;

export const itineraryInputSchema = z.object({
  destination: z.string().trim().min(2, "Destination is required").max(80),
  days: z.number().int().min(1).max(14),
  budget: z.string().trim().min(1, "Budget is required").max(60),
  travelType: z.enum(TRAVEL_TYPES),
  interests: z.array(z.enum(INTERESTS)).min(1, "Pick at least one interest").max(6),
});

export type ItineraryInput = z.infer<typeof itineraryInputSchema>;

export type ItinerarySlot = {
  activity: string;
  place: string;
  details: string;
};

export type ItineraryDay = {
  day: number;
  title: string;
  morning: ItinerarySlot;
  afternoon: ItinerarySlot;
  evening: ItinerarySlot;
  food: string[];
};

export type ItineraryPlan = {
  summary: string;
  tips: string[];
  days: ItineraryDay[];
};

export function buildPrompt(input: ItineraryInput) {
  return `Create a ${input.days}-day travel itinerary for ${input.destination}.
Traveller type: ${input.travelType}. Budget: ${input.budget}.
Interests: ${input.interests.join(", ")}.
Use real, well-known places in the destination. Order stops sensibly by geography.
Respond with JSON only, matching this shape exactly:
{
  "summary": "2 sentence overview",
  "tips": ["3 short practical tips"],
  "days": [
    {
      "day": 1,
      "title": "short day theme",
      "morning": { "activity": "...", "place": "...", "details": "1-2 sentences" },
      "afternoon": { "activity": "...", "place": "...", "details": "1-2 sentences" },
      "evening": { "activity": "...", "place": "...", "details": "1-2 sentences" },
      "food": ["2-3 specific food or restaurant suggestions"]
    }
  ]
}
Return exactly ${input.days} day objects.`;
}
