import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-sm text-muted-foreground">
            Web development for large companies with complex projects.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm" aria-label="Footer">
          <Link to="/services" className="text-muted-foreground hover:text-foreground">
            Services
          </Link>
          <Link to="/work" className="text-muted-foreground hover:text-foreground">
            Work
          </Link>
          <Link to="/quote" className="text-muted-foreground hover:text-foreground">
            Request a quote
          </Link>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} despicabledev. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
