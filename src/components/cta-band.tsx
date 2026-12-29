import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-6 py-14 text-center md:px-16">
        <div aria-hidden="true" className="bg-glow absolute inset-0" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-extrabold md:text-5xl">
            Tell us about the project. We'll come back with a price.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Share the scope, the systems involved and your timeline. We'll review it and send a
            quote.
          </p>
          <Button asChild className="shadow-glow mt-8 h-12 px-7 text-base">
            <Link to="/quote">
              Request a quote <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
