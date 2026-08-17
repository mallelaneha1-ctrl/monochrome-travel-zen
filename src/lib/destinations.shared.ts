import { z } from "zod";

export const DEST_TRAVEL_TYPES = ["Solo", "Couple", "Family", "Friends"] as const;
export const WEATHER_OPTIONS = ["Warm", "Cold", "Mild", "Tropical", "Snowy", "Any"] as const;
export const DEST_INTERESTS = [
  "Beaches",
  "Mountains",
  "Food",
  "Shopping",
  "Adventure",
  "Culture",
  "Relaxation",
] as const;

export const destinationInputSchema = z.object({
  origin: z.string().trim().min(2, "Starting location is required").max(80),
  budget: z.string().trim().min(1, "Budget is required").max(60),
  days: z.number().int().min(1).max(60),
  travelType: z.enum(DEST_TRAVEL_TYPES),
  weather: z.enum(WEATHER_OPTIONS),
  interests: z.array(z.enum(DEST_INTERESTS)).min(1, "Pick at least one interest").max(7),
});

export type DestinationInput = z.infer<typeof destinationInputSchema>;

export type DestinationMatch = {
  name: string;
  country: string;
  why: string;
  estimatedBudget: string;
  bestTimeToVisit: string;
  recommendedDays: string;
  topExperiences: string[];
};

export type DestinationResult = {
  summary: string;
  destinations: DestinationMatch[];
};

export function buildDestinationPrompt(input: DestinationInput) {
  return `Recommend 4 real travel destinations for a traveller starting from ${input.origin}.
Budget: ${input.budget}. Trip length: ${input.days} days. Traveller type: ${input.travelType}.
Preferred weather: ${input.weather}. Interests: ${input.interests.join(", ")}.
Consider realistic travel distance and cost from the starting location.
Respond with JSON only, matching this shape exactly:
{
  "summary": "1-2 sentence overview of the picks",
  "destinations": [
    {
      "name": "City or region",
      "country": "Country",
      "why": "2 sentences on why it matches this traveller",
      "estimatedBudget": "total estimated cost range for the trip",
      "bestTimeToVisit": "months or season",
      "recommendedDays": "e.g. 5-6 days",
      "topExperiences": ["3-4 specific things to do"]
    }
  ]
}
Return between 3 and 5 destination objects.`;
}
