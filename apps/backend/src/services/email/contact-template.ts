import type { ContactSubmission } from "../../modules/contact/contact.types";

const inquiryLabels: Record<ContactSubmission["inquiry"], string> = {
  demo: "Product Demo",
  enterprise: "Enterprise Inquiry",
  partnership: "Partnership",
  general: "General Question",
};

export interface ContactEmailContent {
  subject: string;
  html: string;
  text: string;
}

export function createContactEmailContent(
  submission: ContactSubmission,
  submittedAt: Date,
): ContactEmailContent {
  const inquiry = inquiryLabels[submission.inquiry];
  const timestamp = submittedAt.toISOString();
  const company = submission.company || "Not provided";

  return {
    subject: `New AETHER contact inquiry - ${inquiry}`,
    html: [
      "<!doctype html>",
      '<html lang="en"><body style="font-family:Arial,sans-serif;color:#14202b;">',
      "<h1>New AETHER contact inquiry</h1>",
      "<table>",
      `<tr><th align="left">Name</th><td>${escapeHtml(submission.name)}</td></tr>`,
      `<tr><th align="left">Email</th><td>${escapeHtml(submission.email)}</td></tr>`,
      `<tr><th align="left">Company</th><td>${escapeHtml(company)}</td></tr>`,
      `<tr><th align="left">Inquiry</th><td>${escapeHtml(inquiry)}</td></tr>`,
      "</table>",
      "<h2>Message</h2>",
      `<p style="white-space:pre-wrap">${escapeHtml(submission.message)}</p>`,
      `<p><small>Submitted at: ${escapeHtml(timestamp)} (UTC)</small></p>`,
      "</body></html>",
    ].join(""),
    text: [
      "New AETHER contact inquiry",
      "",
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      `Company: ${company}`,
      `Inquiry: ${inquiry}`,
      "",
      "Message:",
      submission.message,
      "",
      `Submitted at: ${timestamp} (UTC)`,
    ].join("\n"),
  };
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}
