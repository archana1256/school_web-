import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SchoolCrest from "@/components/branding/SchoolCrest";

export default function AdmissionCTA() {
  return (
    <section
      className="admission-cta"
      aria-labelledby="admission-cta-heading"
    >
      {/* Decorative School Crest */}

      <div
        className="admission-cta-decoration"
        aria-hidden="true"
      >
        <SchoolCrest />
      </div>

      <Container className="admission-cta-container">
        <div className="admission-cta-content">
          <div className="gold-divider" />

          <h2 id="admission-cta-heading">
            A remarkable future

            <span>
              begins here.
            </span>
          </h2>

          <p>
            Discover what a Ravenwood education
            could mean for your child. Explore
            our learning environment, meet our
            educators and take the next step
            towards a meaningful educational
            journey.
          </p>
        </div>

        <div className="admission-cta-actions">
          <Link
            href="/admissions"
            className="button-primary"
          >
            Admissions Enquiry

            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
            />
          </Link>

          <Link
            href="/admissions#campus-visit"
            className="button-outline"
          >
            Schedule a Visit
          </Link>
        </div>
      </Container>
    </section>
  );
}