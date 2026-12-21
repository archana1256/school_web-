import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Terms of Use",
};

export default function TermsPage() {
  return (
    <main className="section-padding">
      <Container>
        <SectionHeading
          title="Terms of Use"
          description="General information regarding the use of this website."
        />

        <div className="legal-page-content">
          <h2>Website Information</h2>

          <p>
            Ravenwood International School is
            a fictional educational institution
            created for demonstration purposes.
            The academic programmes, facilities
            and institutional descriptions are
            illustrative.
          </p>

          <h2>Admissions Information</h2>

          <p>
            Information presented on this
            demonstration website does not
            constitute an admission offer
            or an official institutional
            commitment.
          </p>

          <h2>External Content</h2>

          <p>
            Photographs and other externally
            hosted resources may be subject
            to the terms and intellectual
            property rights of their respective
            providers.
          </p>

          <h2>Institutional Use</h2>

          <p>
            Before commercial deployment,
            all demonstration content must
            be replaced with accurate and
            authorised institutional information.
          </p>
        </div>
      </Container>
    </main>
  );
}