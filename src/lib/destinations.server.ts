import {
  buildDestinationPrompt,
  type DestinationInput,
  type DestinationResult,
} from "./destinations.shared";

export async function recommendDestinations(
  input: DestinationInput,
): Promise<DestinationResult> {
  const apiKey = process.env["GEMINI"];
  if (!apiKey) throw new Error("AI is not configured for this project.");

  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      method: "POST",
      headers: {
        "x-goog-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [
            {
              text: "You are an expert travel advisor. Always reply with valid JSON only, no markdown fences.",
            },
          ],
        },
        contents: [
          { role: "user", parts: [{ text: buildDestinationPrompt(input) }] },
        ],
        generationConfig: { responseMimeType: "application/json" },
      }),
    },
  );

  if (res.status === 429)
    throw new Error("Too many requests right now. Please try again in a moment.");
  if (res.status === 402)
    throw new Error("AI credits are exhausted. Please top up to keep generating.");
  if (!res.ok) {
    console.error("Gemini API error", res.status, await res.text());
    throw new Error("The recommendation service is unavailable. Please try again.");
  }

  const payload = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const raw =
    payload.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  const cleaned = raw.replace(/^```(?:json)?/i, "").replace(/```$/, "").trim();

  let parsed: DestinationResult;
  try {
    parsed = JSON.parse(cleaned) as DestinationResult;
  } catch {
    throw new Error("Could not read the recommendations. Please try again.");
  }
  if (!Array.isArray(parsed.destinations) || parsed.destinations.length === 0) {
    throw new Error("No destinations came back. Please try again.");
  }
  return {
    summary: parsed.summary ?? "",
    destinations: parsed.destinations.slice(0, 5),
  };
}
