import Link from "next/link";
import Image from "next/image";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";

import { images } from "@/data/images";

export default function CampusLocation() {
  return (
    <section className="contact-campus-section">
      <div className="contact-campus-background">
        <Image
          src={images.campus.building}
          alt="Ravenwood campus architecture"
          fill
          sizes="100vw"
          className="contact-campus-image"
        />
      </div>

      <div className="contact-campus-overlay" />

      <Container className="contact-campus-content">
        <div className="gold-divider" />

        <h2>
          Experience Ravenwood
          <span>in person.</span>
        </h2>

        <p>
          Explore our learning spaces, discover our campus
          and meet the people who make Ravenwood an
          inspiring educational community.
        </p>

        <div className="contact-campus-actions">
          <Link
            href="/admissions#campus-visit"
            className="button-primary"
          >
            Arrange a Campus Visit
            <ArrowUpRight size={18} />
          </Link>

          <Link
            href="/campus"
            className="button-outline"
          >
            Explore Our Campus
          </Link>
        </div>
      </Container>
    </section>
  );
}