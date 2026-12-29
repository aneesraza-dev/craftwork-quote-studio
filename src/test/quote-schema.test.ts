import { describe, expect, it } from "vitest";

import { quoteSchema } from "@/lib/quote-schema";

const valid = {
  name: "Dana Whitfield",
  email: "dana@example.com",
  company: "Oakline Retail Group",
  companySize: "1,000 – 5,000 employees",
  service: "Custom web applications",
  budget: "$100,000 – $500,000",
  timeline: "3 – 6 months",
  details: "We need a new customer portal connected to our ERP.",
};

describe("quote request rules", () => {
  it("accepts a complete request", () => {
    expect(quoteSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(quoteSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a request without a project description", () => {
    expect(quoteSchema.safeParse({ ...valid, details: "Website" }).success).toBe(false);
  });

  it("rejects a request with no service chosen", () => {
    expect(quoteSchema.safeParse({ ...valid, service: "" }).success).toBe(false);
  });
});
