import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { services } from "@/lib/site-data";

const title = "Services — despicabledev";
const description =
  "Enterprise web platforms, custom applications, legacy modernisation, e-commerce, design systems, audits and ongoing support.";

export const Route = createFileRoute("/services")({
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
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-10 lg:pt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Services</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold md:text-6xl">
          Everything a large web project needs, under one roof.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Bring us a new build, a system that has outgrown itself, or a platform that simply needs
          looking after.
        </p>
      </section>
      <section className="mx-auto max-w-6xl px-5">
        <ul className="divide-y divide-border border-y border-border">
          {services.map((s, i) => (
            <li
              key={s.id}
              id={s.id}
              className="grid gap-6 py-10 md:grid-cols-[auto_1fr_1fr] md:gap-12"
            >
              <span className="font-mono text-sm text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="text-2xl font-bold md:text-3xl">{s.title}</h2>
                <p className="mt-3 text-muted-foreground">{s.summary}</p>
              </div>
              <ul className="space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-primary" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
