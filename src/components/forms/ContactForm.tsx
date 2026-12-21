"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  ArrowUpRight,
  ChevronDown,
  Info,
} from "lucide-react";

import {
  contactDetails,
  enquirySubjects,
} from "@/data/contact";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  consent: false,
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);

  const [status, setStatus] = useState("");

  function updateField<K extends keyof typeof initialForm>(
    field: K,
    value: (typeof initialForm)[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setStatus("");
  }

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const recipient =
      form.subject === "Admissions"
        ? contactDetails.admissionsEmail ||
          contactDetails.email
        : contactDetails.email;

    if (!recipient) {
      setStatus(
        "This is a demonstration website. The school email address has not been configured yet."
      );

      return;
    }

    const subject = encodeURIComponent(
      `Ravenwood Enquiry — ${form.subject}`
    );

    const body = encodeURIComponent(
      `Name: ${form.firstName} ${form.lastName}\n` +
        `Email: ${form.email}\n` +
        `Phone: ${form.phone || "Not provided"}\n` +
        `Subject: ${form.subject}\n\n` +
        `Message:\n${form.message}`
    );

    window.location.href =
      `mailto:${recipient}?subject=${subject}&body=${body}`;

    setStatus(
      "Please complete your enquiry using your email application."
    );
  }

  return (
    <form
      className="ravenwood-contact-form"
      onSubmit={handleSubmit}
    >
      <div className="contact-form-row">
        <div className="contact-form-field">
          <label htmlFor="contact-first-name">
            First Name *
          </label>

          <input
            id="contact-first-name"
            type="text"
            autoComplete="given-name"
            placeholder="First name"
            value={form.firstName}
            onChange={(event) =>
              updateField(
                "firstName",
                event.target.value
              )
            }
            required
          />
        </div>

        <div className="contact-form-field">
          <label htmlFor="contact-last-name">
            Last Name *
          </label>

          <input
            id="contact-last-name"
            type="text"
            autoComplete="family-name"
            placeholder="Last name"
            value={form.lastName}
            onChange={(event) =>
              updateField(
                "lastName",
                event.target.value
              )
            }
            required
          />
        </div>
      </div>

      <div className="contact-form-row">
        <div className="contact-form-field">
          <label htmlFor="contact-email">
            Email Address *
          </label>

          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="Your email address"
            value={form.email}
            onChange={(event) =>
              updateField("email", event.target.value)
            }
            required
          />
        </div>

        <div className="contact-form-field">
          <label htmlFor="contact-phone">
            Phone Number
          </label>

          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="Your phone number"
            value={form.phone}
            onChange={(event) =>
              updateField("phone", event.target.value)
            }
          />
        </div>
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-subject">
          Nature of Enquiry *
        </label>

        <div className="contact-select-wrapper">
          <select
            id="contact-subject"
            value={form.subject}
            onChange={(event) =>
              updateField("subject", event.target.value)
            }
            required
          >
            <option value="" disabled>
              Select a subject
            </option>

            {enquirySubjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>

          <ChevronDown size={17} />
        </div>
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-message">
          Your Message *
        </label>

        <textarea
          id="contact-message"
          rows={6}
          placeholder="How can we help you?"
          value={form.message}
          onChange={(event) =>
            updateField("message", event.target.value)
          }
          required
        />
      </div>

      <label className="contact-form-consent">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(event) =>
            updateField("consent", event.target.checked)
          }
          required
        />

        <span>
          I agree to be contacted by Ravenwood International
          School regarding my enquiry.
        </span>
      </label>

      <button
        type="submit"
        className="contact-submit-button"
      >
        Submit Enquiry

        <ArrowUpRight size={19} strokeWidth={1.6} />
      </button>

      {status && (
        <div
          className="contact-form-status"
          role="status"
        >
          <Info size={18} />

          <p>{status}</p>
        </div>
      )}
    </form>
  );
}