import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import ImageReveal from "@/components/ui/ImageReveal";

import { principal } from "@/data/faculty";

export default function PrincipalsMessage() {
  return (
    <section className="principals-message section-padding">
      <Container className="principals-message-grid">
        <div className="principals-message-content">
          <div className="gold-divider" />

          <h2 className="principals-message-heading">
            A Message from

            <span>the Principal.</span>
          </h2>

          <blockquote className="principals-quote">
            Education is not simply about
            preparing for the future. It is
            about shaping it.
          </blockquote>

          <div className="principals-message-text">
            <p>
              Every child brings a unique perspective,
              a distinct talent and an extraordinary
              potential. Our responsibility as educators
              is to create an environment where these
              qualities can flourish.
            </p>

            <p>
              At Ravenwood, we believe that academic
              achievement must be accompanied by
              compassion, integrity, creativity and
              the confidence to embrace new challenges.
            </p>

            <p>
              We look forward to welcoming families
              who share our belief in the transformative
              power of education.
            </p>
          </div>

          <div className="principal-signature">
            <h3>{principal.name}</h3>

            <p>{principal.designation}</p>
          </div>

          <Link
            href="/faculty"
            className="editorial-link"
          >
            Meet Our Leadership

            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
            />
          </Link>
        </div>

        <div className="principal-image-wrapper">
          <ImageReveal
            src={principal.image}
            alt="Illustrative school principal portrait"
            className="principal-image"
          />

          <div
            className="principal-image-border"
            aria-hidden="true"
          />
        </div>
      </Container>
    </section>
  );
}