import { buildPrompt, type ItineraryInput, type ItineraryPlan } from "./itinerary.shared";

export async function generatePlan(input: ItineraryInput): Promise<ItineraryPlan> {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) throw new Error("AI is not configured for this project.");

  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/gemini-2.5-flash",
      messages: [
        {
          role: "system",
          content:
            "You are an expert travel planner. Always reply with valid JSON only, no markdown fences.",
        },
        { role: "user", content: buildPrompt(input) },
      ],
      response_format: { type: "json_object" },
    }),
  });

  if (res.status === 429) throw new Error("Too many requests right now. Please try again in a moment.");
  if (res.status === 402) throw new Error("AI credits are exhausted. Please top up to keep generating.");
  if (!res.ok) {
    console.error("AI gateway error", res.status, await res.text());
    throw new Error("The itinerary service is unavailable. Please try again.");
  }

  const payload = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const raw = payload.choices?.[0]?.message?.content ?? "";
  const cleaned = raw.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();

  let parsed: ItineraryPlan;
  try {
    parsed = JSON.parse(cleaned) as ItineraryPlan;
  } catch {
    throw new Error("Could not read the generated itinerary. Please try again.");
  }
  if (!Array.isArray(parsed.days) || parsed.days.length === 0) {
    throw new Error("The itinerary came back empty. Please try again.");
  }
  return {
    summary: parsed.summary ?? "",
    tips: Array.isArray(parsed.tips) ? parsed.tips : [],
    days: parsed.days,
  };
}
