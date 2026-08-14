import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env['SUPABASE_URL'];
    const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
    if (!url || !key) throw new Error("Database configuration is missing");

    const isNewApiKey =
      key.startsWith('sb_publishable_') || key.startsWith('sb_secret_');

    const supabase = createClient<Database>(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        storage: undefined,
      },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(
            typeof Request !== "undefined" && input instanceof Request
              ? input.headers
              : undefined,
          );
          if (init?.headers) {
            new Headers(init.headers).forEach((value, key) =>
              headers.set(key, value),
            );
          }
          if (isNewApiKey && headers.get('Authorization') === `Bearer ${key}`) {
            headers.delete('Authorization');
          }
          headers.set('apikey', key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await supabase.from('contact_messages').insert({
      name: data.name,
      email: data.email,
      message: data.message,
    });

    if (error) throw new Error(error.message);
    return { ok: true };
  });
