import { notifyOwner } from "@lovable.dev/email-js";

import { supabaseAdmin } from "@/integrations/supabase/client.server";

import type { QuoteInput } from "./quote-schema";

export async function saveQuoteRequest(input: QuoteInput): Promise<{ ok: boolean }> {
  const { trap, companySize, ...rest } = input;
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin
    .from("quote_requests")
    .insert({ id, ...rest, company_size: companySize });
  if (error) {
    console.error("quote request not saved", error.message);
    return { ok: false };
  }
  if (trap) return { ok: true }; // a bot or a check: stored, not emailed

  // Emails the project's owner on every run, in the preview too.
  const result = await notifyOwner(
    {
      subject: "New quote request",
      text: [
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Company: ${input.company} (${companySize})`,
        `Service: ${input.service}`,
        `Budget: ${input.budget}`,
        `Timeline: ${input.timeline}`,
        "",
        input.details,
      ].join("\n"),
      replyTo: input.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `quote-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
