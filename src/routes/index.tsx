import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import { CtaBand } from "@/components/cta-band";
import { ProjectCard } from "@/components/project-card";
import { Button } from "@/components/ui/button";
import { processSteps, projects, services } from "@/lib/site-data";

const title = "despicabledev — Web development for large companies";
const description =
  "despicabledev builds and modernises web platforms, applications and online stores for large companies. Request a quote for your project.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const checks = [
  "build  compiled without warnings",
  "tests  all suites passed",
  "a11y   no accessibility issues found",
  "scan   no known vulnerabilities",
  "ship   released to production",
];

const reasons = [
  {
    title: "Built for sign-off",
    text: "Clear scope, documented decisions and reviews at every stage, so procurement, security and IT can all say yes.",
  },
  {
    title: "At home in complex estates",
    text: "We connect to the systems you already run instead of asking you to replace them.",
  },
  {
    title: "Yours to keep",
    text: "Clean code, full documentation and a proper handover. Your teams can take it from there, or we stay on.",
  },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40" />
        <div aria-hidden="true" className="bg-glow absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.25fr_1fr] lg:py-32">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              Web development for large companies
            </p>
            <h1 className="mt-5 text-5xl leading-[1.02] font-extrabold md:text-7xl">
              Wickedly good engineering for <span className="text-primary">serious</span> companies.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              despicabledev designs, builds and modernises the web platforms, applications and
              online stores that large organisations depend on.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild className="shadow-glow h-12 px-7 text-base">
                <Link to="/quote">
                  Request a quote <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-12 px-7 text-base">
                <Link to="/services">See our services</Link>
              </Button>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="rounded-xl border border-border bg-card font-mono text-sm shadow-glow"
          >
            <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
              <span className="size-2.5 rounded-full bg-muted-foreground/40" />
              <span className="size-2.5 rounded-full bg-muted-foreground/40" />
              <span className="size-2.5 rounded-full bg-primary" />
              <span className="ml-3 text-xs text-muted-foreground">release — production</span>
            </div>
            <div className="space-y-3 p-5">
              <p className="text-muted-foreground">
                <span className="text-primary">$</span> despicabledev release
              </p>
              {checks.map((c) => (
                <p key={c} className="flex gap-3 whitespace-pre">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="truncate">{c}</span>
                </p>
              ))}
              <p className="pt-2 text-primary">
                Done. Nothing evil happened.
                <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-primary" />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">What we do</p>
            <h2 className="mt-3 max-w-xl text-3xl font-extrabold md:text-5xl">
              One team for the whole web estate.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            All services <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((s, i) => (
            <li key={s.id} className="bg-background p-7 transition-colors hover:bg-card">
              <span className="font-mono text-xs text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">How we work</p>
          <h2 className="mt-3 max-w-xl text-3xl font-extrabold md:text-5xl">
            A plan and a price before a line of code.
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title} className="border-t border-primary pt-5">
                <span className="font-mono text-xs text-muted-foreground">Step {i + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Why despicabledev
        </p>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title}>
              <h3 className="text-2xl font-bold">{r.title}</h3>
              <p className="mt-3 text-muted-foreground">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-4">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl font-extrabold md:text-5xl">Selected work</h2>
          <Link
            to="/work"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            All projects <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.slice(0, 2).map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
