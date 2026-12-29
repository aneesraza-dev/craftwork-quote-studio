import { createFileRoute } from "@tanstack/react-router";

import { CtaBand } from "@/components/cta-band";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/site-data";

const title = "Work — despicabledev";
const description =
  "Selected web platforms, applications and online stores built by despicabledev for large companies.";

export const Route = createFileRoute("/work")({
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
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-10 lg:pt-24">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Work</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold md:text-6xl">
          Big systems, delivered without drama.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          A selection of the kind of projects we take on.
        </p>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </section>
      <CtaBand />
    </>
  );
}
