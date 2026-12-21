import Image from "next/image";

import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";

interface PageHeroProps {
  title: string;
  accent?: string;
  description?: string;
  image: string;
  imageAlt: string;
  breadcrumbs: {
    label: string;
    href?: string;
  }[];
  imagePosition?: string;
}

export default function PageHero({
  title,
  accent,
  description,
  image,
  imageAlt,
  breadcrumbs,
  imagePosition = "center",
}: PageHeroProps) {
  return (
    <section className="inner-page-hero">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="inner-page-hero-image"
        style={{
          objectPosition: imagePosition,
        }}
      />

      <div
        className="inner-page-hero-overlay"
        aria-hidden="true"
      />

      <Container className="inner-page-hero-content">
        <Breadcrumb items={breadcrumbs} />

        <div className="inner-page-hero-copy">
          <div className="gold-divider" />

          <h1>
            {title}

            {accent && (
              <span>{accent}</span>
            )}
          </h1>

          {description && (
            <p>{description}</p>
          )}
        </div>
      </Container>
    </section>
  );
}