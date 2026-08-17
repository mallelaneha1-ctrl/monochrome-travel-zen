import { createServerFn } from "@tanstack/react-start";
import { destinationInputSchema } from "./destinations.shared";

export const findDestinations = createServerFn({ method: "POST" })
  .inputValidator((input) => destinationInputSchema.parse(input))
  .handler(async ({ data }) => {
    const { recommendDestinations } = await import("./destinations.server");
    return { result: await recommendDestinations(data) };
  });
