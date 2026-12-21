import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";

import { images } from "@/data/images";

export default function VirtualTour() {
  return (
    <section
      className="campus-experience-banner"
      aria-labelledby="campus-experience-heading"
    >
      <Image
        src={images.campus.building}
        alt="Illustrative academic campus architecture"
        fill
        sizes="100vw"
        className="campus-experience-image"
      />

      <div
        className="campus-experience-overlay"
        aria-hidden="true"
      />

      <Container className="campus-experience-container">
        <div className="campus-experience-content">
          <div className="gold-divider" />

          <h2 id="campus-experience-heading">
            Experience

            <span>Ravenwood.</span>
          </h2>

          <p>
            Discover the spaces where learning,
            friendship and inspiration come together.
            Explore our campus and imagine the
            possibilities that await.
          </p>

          <div className="campus-experience-actions">
            <Link
              href="/gallery"
              className="button-primary"
            >
              Explore Gallery

              <ArrowUpRight
                size={17}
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
        </div>
      </Container>
    </section>
  );
}