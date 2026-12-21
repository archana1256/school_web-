import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <main className="section-padding">
      <Container>
        <SectionHeading
          title="Privacy Policy"
          description="Information regarding privacy and the responsible handling of personal information."
        />

        <div className="legal-page-content">
          <p>
            Ravenwood International School is
            currently a demonstration website
            template. This page is intended to
            illustrate the structure of a school
            privacy policy.
          </p>

          <h2>Information Collection</h2>

          <p>
            A deployed school website may collect
            information submitted through admission
            enquiries, contact forms and campus
            visit requests.
          </p>

          <h2>Use of Information</h2>

          <p>
            The institution must explain how
            submitted information is used,
            stored, protected and shared.
          </p>

          <h2>External Services</h2>

          <p>
            This website may display resources
            hosted by external providers,
            including photographs and fonts.
          </p>

          <h2>Contact and Privacy Requests</h2>

          <p>
            Verified institutional contact details
            and applicable privacy procedures
            must be provided before this website
            is used to collect personal information.
          </p>
        </div>
      </Container>
    </main>
  );
}