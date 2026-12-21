"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";

const timeSlots = [
  "9:00 AM – 10:00 AM",
  "10:00 AM – 11:00 AM",
  "11:00 AM – 12:00 PM",
  "12:00 PM – 1:00 PM",
  "2:00 PM – 3:00 PM",
  "3:00 PM – 4:00 PM",
];

export default function CampusVisitForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const visitDate = String(data.get("Visit Date"));

    const selectedDate = new Date(
      `${visitDate}T00:00:00`
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setStatus("Please select a future visit date.");
      return;
    }

    if (selectedDate.getDay() === 0) {
      setStatus(
        "Please select a day between Monday and Saturday."
      );
      return;
    }

    const recipient =
      siteConfig.contact.admissionsEmail ||
      siteConfig.contact.email;

    if (!recipient) {
      setStatus(
        "This is a demonstration website. Campus visit requests are not currently being accepted."
      );
      return;
    }

    const body = Array.from(data.entries())
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n");

    window.location.href =
      `mailto:${recipient}` +
      `?subject=${encodeURIComponent(
        "Ravenwood Campus Visit Request"
      )}` +
      `&body=${encodeURIComponent(body)}`;

    setStatus(
      "Please send your request through your email application. Your visit is subject to confirmation by the school."
    );
  }

  return (
    <form
      className="rw-campus-visit-form"
      onSubmit={handleSubmit}
    >
      <div className="rw-form-grid">
        <label className="rw-form-field rw-field-full">
          <span>Parent / Guardian Name *</span>

          <input
            name="Parent Name"
            placeholder="Your full name"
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

        <label className="rw-form-field">
          <span>Preferred Visit Date *</span>

          <input
            name="Visit Date"
            type="date"
            required
          />
        </label>

        <label className="rw-form-field">
          <span>Preferred Time *</span>

          <select
            name="Preferred Time"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select a time
            </option>

            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </label>

        <label className="rw-form-field rw-field-full">
          <span>Number of Visitors *</span>

          <select
            name="Number of Visitors"
            defaultValue=""
            required
          >
            <option value="" disabled>
              Select number of visitors
            </option>

            {[1, 2, 3, 4, 5, 6].map((number) => (
              <option key={number} value={number}>
                {number}
              </option>
            ))}
          </select>
        </label>

        <label className="rw-form-field rw-field-full">
          <span>Special Requirements</span>

          <textarea
            name="Special Requirements"
            rows={3}
            placeholder="Any questions or accessibility requirements"
          />
        </label>
      </div>

      <label className="rw-form-consent">
        <input type="checkbox" required />

        <span>
          I agree to be contacted regarding my campus
          visit request.
        </span>
      </label>

      <button
        type="submit"
        className="rw-form-submit"
      >
        Request Campus Visit
        <ArrowUpRight size={19} />
      </button>

      <p className="rw-visit-disclaimer">
        Visits are subject to availability and confirmation
        by the admissions office.
      </p>

      {status && (
        <p className="rw-form-status" role="status">
          {status}
        </p>
      )}
    </form>
  );
}