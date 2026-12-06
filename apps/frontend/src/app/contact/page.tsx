import type { Metadata } from "next";
import { SectionShell } from "@/components/layout/SectionShell";
import { ContactForm } from "@/components/sections/ContactForm";
import { PLACEHOLDER_CONTACT } from "@/lib/data/navigation";

export const metadata: Metadata = {
  title: "AETHER — Contact",
  description:
    "Request a guided walkthrough of AETHER Intelligence, discuss enterprise workflows, or share your research requirements.",
};

export default function ContactPage() {
  return (
    <SectionShell polarity="transparent" padding="md">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-label text-label-mono uppercase text-primary">
            CONTACT // AETHER
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
            Start a conversation.
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted text-pretty">
            Request a guided walkthrough of AETHER Intelligence, discuss
            enterprise workflows, or share your research requirements.
          </p>
          <div className="pt-6 border-t border-border-subtle flex flex-col gap-2">
            <span className="font-label text-label-mono uppercase text-secondary">
              BUSINESS CONTACT (PLACEHOLDER)
            </span>
            <span className="font-body text-body-md text-on-surface">
              {PLACEHOLDER_CONTACT.email}
            </span>
            <span className="font-body text-body-sm text-on-surface-muted">
              {PLACEHOLDER_CONTACT.location}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ContactForm messageRows={5} idPrefix="contact" />
        </div>
      </div>
    </SectionShell>
  );
}
