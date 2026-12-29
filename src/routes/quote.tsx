import { createFileRoute } from "@tanstack/react-router";

import { QuoteForm } from "@/components/quote-form";

const title = "Request a quote — despicabledev";
const description =
  "Describe your web project and despicabledev will review it and reply with a price.";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: QuotePage,
});

const steps = [
  "You describe the project and the systems involved.",
  "We review it and ask any questions we need answered.",
  "You receive a quote with scope, plan and price.",
];

function QuotePage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-24">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Request a quote</p>
        <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">Let's price your project.</h1>
        <p className="mt-5 text-lg text-muted-foreground">
          The more you tell us, the more precise the quote. Rough notes are fine.
        </p>
        <ol className="mt-10 space-y-5">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border font-mono text-sm text-primary">
                {i + 1}
              </span>
              <span className="pt-1 text-muted-foreground">{s}</span>
            </li>
          ))}
        </ol>
      </div>
      <QuoteForm />
    </div>
  );
}
