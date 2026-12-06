import Link from "next/link";
import { AetherLogo } from "@/components/ui/AetherLogo";
import { FOOTER_COLUMNS, PLACEHOLDER_CONTACT } from "@/lib/data/navigation";

export function Footer() {
  return (
    <footer
      data-aether-section="solid-dark"
      className="relative z-10 bg-surface-secondary border-t border-border-subtle py-16"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex flex-col gap-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm"
            >
              <AetherLogo size="footer" />
            </Link>
            <p className="font-body text-body-sm text-on-surface-muted max-w-sm">
              AETHER Intelligence — AI-powered research and intelligence
              platform for transforming complex information into structured
              clarity.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="lg:col-span-2 flex flex-col gap-3">
              <span className="font-label text-label-mono uppercase text-on-surface">
                {col.heading}
              </span>
              {col.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-body-sm text-on-surface-muted hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm self-start"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}

          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="font-label text-label-mono uppercase text-on-surface">
              CONTACT
            </span>
            <span className="font-body text-body-sm text-on-surface-muted">
              {PLACEHOLDER_CONTACT.email}
            </span>
            <span className="font-label text-label-mono text-secondary">
              {PLACEHOLDER_CONTACT.footerLocation}
            </span>
          </div>
        </div>

        <div className="pt-8 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
          <span className="font-body text-body-sm text-on-surface-muted">
            © 2026 AETHER. All rights reserved. EA ROES.
          </span>
          <span className="font-label text-label-mono text-on-surface-muted">
            INTELLIGENCE BEYOND INFORMATION
          </span>
        </div>
      </div>
    </footer>
  );
}
