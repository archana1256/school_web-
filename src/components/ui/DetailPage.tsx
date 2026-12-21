import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";

import Container from "@/components/ui/Container";

export interface DetailItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  highlights: string[];
}

interface DetailPageProps {
  item: DetailItem;
  parentTitle: string;
  parentHref: string;
  sectionTitle: string;
  introduction: string;
  highlightsTitle: string;
  relatedTitle: string;
  relatedItems: DetailItem[];
  level?: string;
}

export default function DetailPage({
  item,
  parentTitle,
  parentHref,
  sectionTitle,
  introduction,
  highlightsTitle,
  relatedTitle,
  relatedItems,
  level,
}: DetailPageProps) {
  return (
    <main className="activity-detail-page">
      {/* Hero Section */}

      <section className="activity-detail-hero">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          priority
          sizes="100vw"
          className="activity-detail-hero-image"
        />

        <div
          className="activity-detail-overlay"
          aria-hidden="true"
        />

        <Container className="activity-detail-hero-content">
          <Link
            href={parentHref}
            className="activity-back-link"
          >
            <ArrowLeft size={17} />

            {parentTitle}
          </Link>

          {level && (
            <div className="detail-page-level">
              {level}
            </div>
          )}

          <h1>{item.title}</h1>

          <p>{item.description}</p>
        </Container>
      </section>

      {/* Main Information */}

      <section className="section-padding">
        <Container>
          <div className="activity-detail-grid">
            <div className="activity-detail-description">
              <div className="gold-divider" />

              <h2>{sectionTitle}</h2>

              <p>{item.description}</p>

              <p>{introduction}</p>

              <Link
                href="/admissions"
                className="button-primary"
              >
                Admissions Enquiry

                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="activity-detail-highlights">
              <h2>{highlightsTitle}</h2>

              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>
                    <span>{highlight}</span>

                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Pages */}

      {relatedItems.length > 0 && (
        <section className="activity-related section-padding">
          <Container>
            <h2>{relatedTitle}</h2>

            <div className="activity-related-grid">
              {relatedItems.map((related) => (
                <Link
                  key={related.id}
                  href={related.href}
                  className="activity-related-card"
                >
                  <div className="activity-related-image">
                    <Image
                      src={related.image}
                      alt={related.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>

                  <div className="activity-related-content">
                    <h3>{related.title}</h3>

                    <ArrowUpRight size={20} />
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}