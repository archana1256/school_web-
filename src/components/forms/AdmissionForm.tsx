"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const grades = [
  "Nursery",
  "Kindergarten",
  ...Array.from(
    { length: 12 },
    (_, index) => `Grade ${index + 1}`
  ),
];

export default function AdmissionForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const recipient =
      siteConfig.contact.admissionsEmail ||
      siteConfig.contact.email;

    if (!recipient) {
      setStatus(
        "This is a demonstration website. The admissions email address has not been configured."
      );
      return;
    }

    const body = Array.from(data.entries())
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    window.location.href =
      `mailto:${recipient}` +
      `?subject=${encodeURIComponent(
        "Ravenwood Admission Application"
      )}` +
      `&body=${encodeURIComponent(body)}`;

    setStatus(
      "Please complete your application through your email application."
    );
  }

  return (
    <form
      className="rw-admission-form"
      onSubmit={handleSubmit}
    >
      <fieldset className="rw-form-group">
        <legend>Student Information</legend>

        <div className="rw-form-grid">
          <label className="rw-form-field">
            <span>Student First Name *</span>

            <input
              name="Student First Name"
              placeholder="First name"
              required
            />
          </label>

          <label className="rw-form-field">
            <span>Student Last Name *</span>

            <input
              name="Student Last Name"
              placeholder="Last name"
              required
            />
          </label>

          <label className="rw-form-field">
            <span>Date of Birth *</span>

            <input
              name="Date of Birth"
              type="date"
              required
            />
          </label>

          <label className="rw-form-field">
            <span>Applying for Grade *</span>

            <select
              name="Applying for Grade"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select grade
              </option>

              {grades.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset className="rw-form-group">
        <legend>Parent / Guardian Information</legend>

        <div className="rw-form-grid">
          <label className="rw-form-field rw-field-full">
            <span>Parent / Guardian Name *</span>

            <input
              name="Parent Name"
              placeholder="Full name"
              autoComplete="name"
              required
            />
          </label>

          <label className="rw-form-field">
            <span>Email Address *</span>

            <input
              name="Email"
              type="email"
              placeholder="Email address"
              autoComplete="email"
              required
            />
          </label>

          <label className="rw-form-field">
            <span>Phone Number *</span>

            <input
              name="Phone"
              type="tel"
              placeholder="Phone number"
              autoComplete="tel"
              required
            />
          </label>

          <label className="rw-form-field rw-field-full">
            <span>City of Residence *</span>

            <input
              name="City"
              placeholder="Enter your city"
              required
            />
          </label>
        </div>
      </fieldset>

      <fieldset className="rw-form-group">
        <legend>Academic Information</legend>

        <div className="rw-form-grid">
          <label className="rw-form-field rw-field-full">
            <span>Current / Previous School</span>

            <input
              name="Previous School"
              placeholder="School name, if applicable"
            />
          </label>

          <label className="rw-form-field rw-field-full">
            <span>Additional Information</span>

            <textarea
              name="Additional Information"
              rows={4}
              placeholder="Anything you would like us to know"
            />
          </label>
        </div>
      </fieldset>

      <label className="rw-form-consent">
        <input type="checkbox" required />

        <span>
          I am the parent or authorised guardian and
          agree to be contacted regarding this admission
          application.
        </span>
      </label>

      <button
        type="submit"
        className="rw-form-submit"
      >
        Submit Application
        <ArrowUpRight size={19} />
      </button>

      {status && (
        <p className="rw-form-status" role="status">
          {status}
        </p>
      )}
    </form>
  );
}