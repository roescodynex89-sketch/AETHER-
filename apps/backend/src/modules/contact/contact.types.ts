export type InquiryType = "demo" | "enterprise" | "partnership" | "general";

export interface ContactSubmission {
  name: string;
  email: string;
  company?: string;
  inquiry: InquiryType;
  message: string;
}
