import { createServerFn } from "@tanstack/react-start";

import { quoteSchema } from "./quote-schema";
import { saveQuoteRequest } from "./quote.server";

export const submitQuote = createServerFn({ method: "POST" })
  .inputValidator((d) => quoteSchema.parse(d))
  .handler(async ({ data }) => saveQuoteRequest(data));
