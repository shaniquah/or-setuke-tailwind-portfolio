"use client";

import { useRef, useState, type FormEvent } from "react";

import {
  contactInquiryTypeSchema,
  contactResponseSchema,
  type ContactField,
  type ContactRequest,
} from "../lib/contact-contract";

const contactFields = [
  "name",
  "email",
  "inquiryType",
  "subject",
  "message",
] as const satisfies readonly ContactField[];

function isContactField(value: string): value is ContactField {
  return contactFields.some((field) => field === value);
}

export function ContactForm() {
  const inFlight = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<ContactField, string>>
  >({});

  function handleInvalid(event: FormEvent<HTMLFormElement>) {
    const control = event.target;
    if (
      !(
        control instanceof HTMLInputElement ||
        control instanceof HTMLSelectElement ||
        control instanceof HTMLTextAreaElement
      ) ||
      !isContactField(control.name)
    ) {
      return;
    }

    setFieldErrors((previous) => ({
      ...previous,
      [control.name]: control.name === "email" && control.validity.patternMismatch
        ? "Enter a complete email address, for example name@example.com."
        : control.validationMessage,
    }));
    setStatus("Please correct the marked fields and try again.");
  }

  function clearFieldError(field: ContactField) {
    setFieldErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
    setStatus("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    setStatus("");
    setFieldErrors({});

    const formData = new FormData(form);
    const inquiryType = contactInquiryTypeSchema.safeParse(
      formData.get("inquiryType"),
    );
    if (!inquiryType.success) {
      setFieldErrors({ inquiryType: "Choose an inquiry type." });
      setStatus("Choose an inquiry type before sending your message.");
      return;
    }

    inFlight.current = true;
    setIsSubmitting(true);
    const payload: ContactRequest = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      inquiryType: inquiryType.data,
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = contactResponseSchema.safeParse(await response.json());
      if (!result.success) {
        setStatus("The contact service returned an invalid response.");
      } else if (response.ok && result.data.ok) {
        setStatus(result.data.message);
        form.reset();
      } else if (!result.data.ok) {
        setStatus(result.data.error);
        const errors = result.data.fieldErrors ?? {};
        setFieldErrors(errors);
        const first = contactFields.find((field) => errors[field]);
        if (first) {
          const control = form.elements.namedItem(first);
          if (control instanceof HTMLElement) control.focus();
        }
      } else {
        setStatus("Your message could not be sent. Please email directly.");
      }
    } catch {
      setStatus("The contact service is unavailable. Please email directly.");
    } finally {
      inFlight.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="contact-form"
      onInvalidCapture={handleInvalid}
      onSubmit={handleSubmit}
    >
      <p className="form-required-note">
        Fields marked <span aria-hidden="true">*</span> are required.
      </p>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          autoComplete="off"
          id="website"
          name="website"
          tabIndex={-1}
          type="text"
        />
      </div>
      <div className="form-grid">
        <div>
          <label htmlFor="name">
            Name <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            autoComplete="name"
            id="name"
            maxLength={100}
            name="name"
            required
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            placeholder="Your name"
            onChange={() => clearFieldError("name")}
          />
          {fieldErrors.name ? (
            <small className="field-error" id="name-error">
              {fieldErrors.name}
            </small>
          ) : null}
        </div>
        <div>
          <label htmlFor="email">
            Email <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            autoComplete="email"
            id="email"
            inputMode="email"
            maxLength={254}
            name="email"
            required
            type="email"
            pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
            aria-describedby={
              fieldErrors.email ? "email-hint email-error" : "email-hint"
            }
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.email)}
            placeholder="you@example.com"
            onChange={() => clearFieldError("email")}
          />
          <small id="email-hint">Use a complete email address, such as name@example.com.</small>
          {fieldErrors.email ? (
            <small className="field-error" id="email-error">
              {fieldErrors.email}
            </small>
          ) : null}
        </div>
        <div className="form-full">
          <label htmlFor="inquiryType">
            What would you like to discuss?{" "}
            <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <select
            defaultValue=""
            id="inquiryType"
            name="inquiryType"
            required
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.inquiryType)}
            aria-describedby={
              fieldErrors.inquiryType ? "inquiryType-error" : undefined
            }
            onChange={() => clearFieldError("inquiryType")}
          >
            <option disabled value="">
              Choose an inquiry type
            </option>
            <option value="opportunity">Career opportunity</option>
            <option value="collaboration">Project collaboration</option>
            <option value="technical">Technical conversation</option>
            <option value="speaking">Speaking or mentoring</option>
            <option value="other">Something else</option>
          </select>
          {fieldErrors.inquiryType ? (
            <small className="field-error" id="inquiryType-error">
              {fieldErrors.inquiryType}
            </small>
          ) : null}
        </div>
        <div className="form-full">
          <label htmlFor="subject">
            Subject <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <input
            id="subject"
            maxLength={150}
            name="subject"
            required
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldErrors.subject ? "subject-error" : undefined}
            placeholder="A short summary of your inquiry"
            onChange={() => clearFieldError("subject")}
          />
          {fieldErrors.subject ? (
            <small className="field-error" id="subject-error">
              {fieldErrors.subject}
            </small>
          ) : null}
        </div>
        <div className="form-full">
          <label htmlFor="message">
            Message <span className="required-mark" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            maxLength={5_000}
            name="message"
            required
            rows={6}
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "message-error" : undefined}
            placeholder="Tell me a little about what you have in mind..."
            onChange={() => clearFieldError("message")}
          />
          {fieldErrors.message ? (
            <small className="field-error" id="message-error">
              {fieldErrors.message}
            </small>
          ) : null}
        </div>
      </div>
      <button className="primary" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Sending..." : "Send message"}
      </button>
      <p className="form-status" aria-live="polite" role="status">
        {status}
      </p>
    </form>
  );
}
