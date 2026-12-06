"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { useForm } from "react-hook-form";
import { AetherIcon } from "@/components/ui/AetherIcon";
import { Button } from "@/components/ui/Button";
import {
  SelectInput,
  TextareaInput,
  TextInput,
} from "@/components/ui/FormField";
import {
  ContactApiError,
  type ContactFormField,
  submitContact,
} from "@/lib/api/contact";
import {
  ContactFormSchema,
  type ContactFormValues,
  INQUIRY_OPTIONS,
} from "@/lib/validation/contact";

interface ContactFormProps {
  messageRows?: number;
  idPrefix?: string;
}

export function ContactForm({
  messageRows = 4,
  idPrefix = "contact",
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const submissionInFlight = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      inquiry: "demo",
      message: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setSubmitted(false);
    setSubmissionError(null);
    clearErrors();

    try {
      await submitContact(values);
      reset();
      setSubmitted(true);
    } catch (error) {
      if (error instanceof ContactApiError) {
        const fields: ContactFormField[] = [
          "name",
          "email",
          "company",
          "inquiry",
          "message",
        ];
        for (const field of fields) {
          const message = error.fieldErrors[field];
          if (message) {
            setError(field, { type: "server", message });
          }
        }
        setSubmissionError(error.message);
      } else {
        setSubmissionError(
          "We couldn't submit your inquiry right now. Please try again. Your entries are still here.",
        );
      }
    }
  }

  async function onFormSubmit(event: FormEvent<HTMLFormElement>) {
    if (submissionInFlight.current) {
      event.preventDefault();
      return;
    }

    submissionInFlight.current = true;
    try {
      await handleSubmit(onSubmit, onInvalid)(event);
    } finally {
      submissionInFlight.current = false;
    }
  }

  function onInvalid() {
    setSubmitted(false);
    setSubmissionError(null);
  }

  return (
    <div className="bg-surface-card/90 backdrop-blur-md border border-border-subtle rounded-lg p-6 lg:p-8">
      <form
        id="aether-contact-form"
        noValidate
        onSubmit={onFormSubmit}
        aria-busy={isSubmitting}
        className="flex flex-col gap-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <TextInput
            id={`${idPrefix}-name`}
            label="Name"
            type="text"
            required
            disabled={isSubmitting}
            placeholder="Alex Rivera"
            error={errors.name?.message}
            {...register("name")}
          />

          <TextInput
            id={`${idPrefix}-email`}
            label="Work email"
            type="email"
            required
            disabled={isSubmitting}
            placeholder="alex@company.com"
            error={errors.email?.message}
            {...register("email")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <TextInput
            id={`${idPrefix}-company`}
            label="Company"
            type="text"
            disabled={isSubmitting}
            placeholder="Organization name"
            error={errors.company?.message}
            {...register("company")}
          />

          <SelectInput
            id={`${idPrefix}-inquiry`}
            label="Inquiry type"
            disabled={isSubmitting}
            options={INQUIRY_OPTIONS}
            error={errors.inquiry?.message}
            {...register("inquiry")}
          />
        </div>

        <TextareaInput
          id={`${idPrefix}-message`}
          label="Message"
          rows={messageRows}
          required
          disabled={isSubmitting}
          placeholder="Tell us about your research workflow or questions..."
          error={errors.message?.message}
          {...register("message")}
        />

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? (
              <AetherIcon name="sync" className="animate-spin" />
            ) : null}
            <span>{isSubmitting ? "Sending..." : "Send Inquiry"}</span>
          </Button>
          {isSubmitting ? (
            <span
              role="status"
              aria-live="polite"
              className="font-body text-body-sm text-on-surface-muted"
            >
              Sending your inquiry...
            </span>
          ) : null}
        </div>

        {submissionError ? (
          <p
            role="alert"
            aria-live="assertive"
            className="font-body text-body-sm text-error"
          >
            {submissionError}
          </p>
        ) : null}

        {submitted ? (
          <div
            id="contact-success"
            role="status"
            aria-live="polite"
            className="p-4 rounded bg-secondary-tint border border-secondary text-on-secondary-tint font-body text-body-sm"
          >
            Your inquiry has been submitted. Thank you for exploring AETHER
            Intelligence.
          </div>
        ) : null}
      </form>
    </div>
  );
}
