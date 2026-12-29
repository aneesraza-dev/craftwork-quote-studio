import type { Project } from "@/lib/site-data";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <div aria-hidden="true" className="relative border-b border-border bg-muted p-5">
        <div className="bg-glow absolute inset-0 opacity-60" />
        <div className="relative rounded-lg border border-border bg-background">
          <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
            <span className="size-2 rounded-full bg-muted-foreground/40" />
            <span className="size-2 rounded-full bg-muted-foreground/40" />
            <span className="size-2 rounded-full bg-primary" />
          </div>
          <div className="grid grid-cols-[1fr_2fr] gap-3 p-4">
            <div className="space-y-2">
              <div className="h-2 w-3/4 rounded bg-muted-foreground/30" />
              <div className="h-2 w-1/2 rounded bg-muted-foreground/20" />
              <div className="h-2 w-2/3 rounded bg-muted-foreground/20" />
              <div className="mt-4 h-5 w-16 rounded bg-primary" />
            </div>
            <div className="grid grid-cols-3 items-end gap-2">
              <div className="h-8 rounded bg-accent" />
              <div className="h-14 rounded bg-primary/70" />
              <div className="h-11 rounded bg-accent" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {project.client} · {project.sector}
        </p>
        <h3 className="mt-3 text-2xl font-bold">{project.title}</h3>
        <p className="mt-3 flex-1 text-muted-foreground">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
