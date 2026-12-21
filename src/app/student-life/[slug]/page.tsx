import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";

import {
  studentActivities,
  getActivityBySlug,
} from "@/data/studentLife";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

// Generate all activity pages during static export.

export function generateStaticParams() {
  return studentActivities.map((activity) => ({
    slug: activity.slug,
  }));
}

// Generate individual page metadata.

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const activity = getActivityBySlug(slug);

  if (!activity) {
    return {
      title: "Activity Not Found",
    };
  }

  return {
    title: activity.title,
    description: activity.description,
  };
}

export default async function ActivityPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const activity = getActivityBySlug(slug);

  if (!activity) {
    notFound();
  }

  const relatedActivities = studentActivities
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <main className="activity-detail-page">
      {/* Hero */}

      <section className="activity-detail-hero">
        <Image
          src={activity.image}
          alt={activity.imageAlt}
          fill
          priority
          sizes="100vw"
          className="activity-detail-hero-image"
        />

        <div className="activity-detail-overlay" />

        <Container className="activity-detail-hero-content">
          <Link
            href="/student-life"
            className="activity-back-link"
          >
            <ArrowLeft size={17} />

            Student Life
          </Link>

          <h1>{activity.title}</h1>

          <p>{activity.description}</p>
        </Container>
      </section>

      {/* Activity Information */}

      <section className="section-padding">
        <Container>
          <div className="activity-detail-grid">
            <div className="activity-detail-description">
              <div className="gold-divider" />

              <h2>
                Discover Your
                <span> Potential.</span>
              </h2>

              <p>{activity.description}</p>

              <p>
                At Ravenwood International School,
                learning extends beyond the classroom.
                Students are encouraged to explore their
                interests, develop new abilities and
                participate in experiences that support
                their personal development.
              </p>

              <Link
                href="/admissions"
                className="button-primary"
              >
                Admissions Enquiry

                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="activity-detail-highlights">
              <h2>Programme Highlights</h2>

              <ul>
                {activity.highlights.map((highlight) => (
                  <li key={highlight}>
                    <span>{highlight}</span>

                    <ArrowUpRight size={17} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Activities */}

      <section className="activity-related section-padding">
        <Container>
          <h2>Explore More Activities</h2>

          <div className="activity-related-grid">
            {relatedActivities.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="activity-related-card"
              >
                <div className="activity-related-image">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="activity-related-content">
                  <h3>{item.title}</h3>

                  <ArrowUpRight size={20} />
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}