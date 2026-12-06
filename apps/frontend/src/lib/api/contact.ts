import type { ContactFormValues } from "../validation/contact";

export type ContactFormField = keyof ContactFormValues;
export type ContactFieldErrors = Partial<Record<ContactFormField, string>>;

const CONTACT_ENDPOINT = "/api/v1/contact";
const SUCCESS_MESSAGE = "Your inquiry has been submitted.";
const FALLBACK_ERROR_MESSAGE =
  "We couldn't submit your inquiry right now. Please try again. Your entries are still here.";
const NETWORK_ERROR_MESSAGE =
  "We couldn't reach the contact service. Check your connection and try again. Your entries are still here.";
const CONFIGURATION_ERROR_MESSAGE =
  "Contact submissions are temporarily unavailable. Please try again later.";

const API_ERROR_CODES = new Set([
  "MALFORMED_JSON",
  "PAYLOAD_TOO_LARGE",
  "RATE_LIMIT_EXCEEDED",
  "EMAIL_DELIVERY_NOT_CONFIGURED",
  "EMAIL_PROVIDER_REJECTED",
  "EMAIL_PROVIDER_UNCONFIRMED",
  "EMAIL_PROVIDER_UNAVAILABLE",
  "EMAIL_PROVIDER_TIMEOUT",
  "INTERNAL_SERVER_ERROR",
]);

export class ContactApiError extends Error {
  constructor(
    message: string,
    public readonly fieldErrors: ContactFieldErrors = {},
  ) {
    super(message);
    this.name = "ContactApiError";
  }
}

export async function submitContact(
  values: ContactFormValues,
  fetchRequest: typeof fetch = fetch,
): Promise<void> {
  const endpoint = getContactEndpoint();
  const requestBody = {
    name: values.name,
    email: values.email,
    ...(values.company ? { company: values.company } : {}),
    inquiry: values.inquiry,
    message: values.message,
  };

  let response: Response;
  try {
    response = await fetchRequest(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });
  } catch {
    throw new ContactApiError(NETWORK_ERROR_MESSAGE);
  }

  const body = await readResponseBody(response);
  if (response.status === 202 && isContactSuccess(body)) {
    return;
  }

  const apiError = parseApiError(body);
  if (response.status === 422 && apiError?.code === "VALIDATION_ERROR") {
    const fieldErrors = parseFieldErrors(apiError.details);
    throw new ContactApiError(
      Object.keys(fieldErrors).length > 0
        ? "Please review the highlighted fields and try again."
        : "Please review your contact details and try again.",
      fieldErrors,
    );
  }

  if (
    response.status === 202 ||
    !apiError ||
    !API_ERROR_CODES.has(apiError.code)
  ) {
    throw new ContactApiError(FALLBACK_ERROR_MESSAGE);
  }

  throw new ContactApiError(apiError.message);
}

function getContactEndpoint(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!configuredUrl) {
    throw new ContactApiError(CONFIGURATION_ERROR_MESSAGE);
  }

  try {
    const url = new URL(configuredUrl);
    if (
      (url.protocol !== "http:" && url.protocol !== "https:") ||
      url.username ||
      url.password
    ) {
      throw new Error("Invalid API origin.");
    }

    return new URL(CONTACT_ENDPOINT, url.origin).toString();
  } catch {
    throw new ContactApiError(CONFIGURATION_ERROR_MESSAGE);
  }
}

async function readResponseBody(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function isContactSuccess(
  body: unknown,
): body is { data: { message: typeof SUCCESS_MESSAGE } } {
  return (
    isRecord(body) &&
    isRecord(body.data) &&
    body.data.message === SUCCESS_MESSAGE
  );
}

interface ApiError {
  code: string;
  message: string;
  details: unknown;
}

function parseApiError(body: unknown): ApiError | null {
  if (!isRecord(body) || !isRecord(body.error)) {
    return null;
  }

  const { code, message, details } = body.error;
  if (typeof code !== "string" || typeof message !== "string") {
    return null;
  }

  return { code, message, details };
}

function parseFieldErrors(details: unknown): ContactFieldErrors {
  const fieldErrors: ContactFieldErrors = {};
  if (!Array.isArray(details)) {
    return fieldErrors;
  }

  for (const detail of details) {
    if (
      !isRecord(detail) ||
      typeof detail.field !== "string" ||
      typeof detail.message !== "string" ||
      !isContactFormField(detail.field)
    ) {
      continue;
    }

    fieldErrors[detail.field] = detail.message;
  }

  return fieldErrors;
}

function isContactFormField(field: string): field is ContactFormField {
  return ["name", "email", "company", "inquiry", "message"].includes(field);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
