"use client";

import { useState } from "react";

import {
  Plus,
  Minus,
  ArrowUpRight,
} from "lucide-react";

import Link from "next/link";

import Container from "@/components/ui/Container";

const admissionFAQs = [
  {
    question: "How do I apply for admission?",
    answer:
      "You can begin by completing the admission application form available on this page. Our admissions team will guide you through the relevant requirements, supporting documents and subsequent stages of the process.",
  },
  {
    question: "Which grades are available for admission?",
    answer:
      "Ravenwood's proposed academic programmes range from Early Years through Grade XII. Admission to a particular grade is subject to availability, eligibility and programme requirements.",
  },
  {
    question: "Can I visit the school before applying?",
    answer:
      "Families are encouraged to explore the campus before making an admission decision. You can submit a campus visit request using the form on this page. Visits are subject to confirmation by the admissions team.",
  },
  {
    question: "Is an entrance assessment required?",
    answer:
      "Assessment and interaction requirements may vary according to the student's age, intended grade and previous academic experience. The admissions team will communicate the relevant requirements during the application process.",
  },
  {
    question: "What documents are required for admission?",
    answer:
      "The indicative document checklist includes a birth certificate, previous academic records, photographs, parent or guardian identification and a transfer certificate where applicable. Please confirm the final requirements with the admissions office.",
  },
  {
    question: "How can I obtain information about school fees?",
    answer:
      "Families should contact the admissions office directly for the applicable fee structure, payment schedules and any additional programme-related charges.",
  },
  {
    question: "Can students transfer from another school?",
    answer:
      "Transfer applications may be considered subject to grade availability, academic compatibility and the relevant supporting documents. The admissions team can provide guidance based on the student's circumstances.",
  },
  {
    question: "How will I know the status of my application?",
    answer:
      "Once a valid application has been received and reviewed, the admissions office will communicate the next steps using the contact information provided by the parent or guardian.",
  },
];

export default function AdmissionFAQ() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(0);

  function toggleFAQ(index: number) {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  }

  return (
    <section
      id="admission-faq"
      className="rw-faq-section section-padding"
    >
      <Container>
        <div className="rw-faq-layout">
          <div className="rw-faq-introduction">
            <div className="gold-divider" />

            <h2>
              Your Questions,
              <span>Answered.</span>
            </h2>

            <p>
              Choosing the right school is an important
              decision. Find answers to frequently
              asked questions about the Ravenwood
              admission journey.
            </p>

            <div className="rw-faq-contact">
              <h3>Still have questions?</h3>

              <p>
                Our admissions team is here to help
                you explore the next steps.
              </p>

              <Link
                href="/contact"
                className="button-outline"
              >
                Get in Touch

                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="rw-faq-list">
            {admissionFAQs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <article
                  key={faq.question}
                  className={`rw-faq-item ${
                    isOpen ? "rw-faq-open" : ""
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`rw-faq-button-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`rw-faq-answer-${index}`}
                      className="rw-faq-question"
                      onClick={() => toggleFAQ(index)}
                    >
                      <span>{faq.question}</span>

                      <span className="rw-faq-toggle">
                        {isOpen ? (
                          <Minus
                            size={21}
                            strokeWidth={1.5}
                          />
                        ) : (
                          <Plus
                            size={21}
                            strokeWidth={1.5}
                          />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`rw-faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`rw-faq-button-${index}`}
                    aria-hidden={!isOpen}
                    className="rw-faq-answer"
                  >
                    <div className="rw-faq-answer-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}