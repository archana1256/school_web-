import type { Metadata } from "next";

import Link from "next/link";

import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
  Check,
} from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AcademicCard from "@/components/cards/AcademicCard";

import AdmissionCTA from "@/sections/home/AdmissionCTA";

import {
  academicProgrammes,
  getAcademicProgramme,
} from "@/data/academics";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return academicProgrammes.map((programme) => ({
    slug: programme.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const programme = getAcademicProgramme(slug);

  if (!programme) {
    return {
      title: "Programme Not Found",
    };
  }

  return {
    title: programme.title,
    description: programme.description,
  };
}

export default async function Page({
  params,
}: PageProps) {
  const { slug } = await params;

  const programme = getAcademicProgramme(slug);

  if (!programme) {
    notFound();
  }

  const relatedProgrammes =
    academicProgrammes.filter(
      (item) => item.slug !== slug
    );

  return (
    <main className="academic-detail-page">
      <PageHero
        title={programme.title}
        accent={programme.level}
        description={programme.description}
        image={programme.image}
        imageAlt={programme.imageAlt}
        breadcrumbs={[
          {
            label: "Academics",
            href: "/academics",
          },
          {
            label: programme.title,
          },
        ]}
      />

      <section className="academic-detail-overview section-padding">
        <Container>
          <div className="academic-detail-layout">
            <div className="academic-detail-content">
              <Link
                href="/academics"
                className="editorial-link"
              >
                <ArrowLeft size={17} />

                All Academic Programmes
              </Link>

              <div className="gold-divider" />

              <h2>
                Discover a Meaningful

                <span>Learning Journey.</span>
              </h2>

              <p>{programme.description}</p>

              <p>
                At Ravenwood International School,
                our approach to education encourages
                students to develop academic
                understanding, confidence, curiosity
                and independent thinking.
              </p>

              <p>
                Through structured learning,
                practical experiences and creative
                exploration, students are encouraged
                to discover their individual
                abilities and develop a lifelong
                appreciation for knowledge.
              </p>

              <Link
                href="/admissions"
                className="button-primary"
              >
                Admissions Enquiry

                <ArrowUpRight size={17} />
              </Link>
            </div>

            <aside className="academic-detail-highlights">
              <div className="gold-divider" />

              <span className="academic-detail-level">
                {programme.level}
              </span>

              <h3>Programme Highlights</h3>

              <ul>
                {programme.highlights.map(
                  (highlight) => (
                    <li key={highlight}>
                      <Check
                        size={19}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                      <span>{highlight}</span>
                    </li>
                  )
                )}
              </ul>

              <Link
                href="/admissions#campus-visit"
                className="button-outline"
              >
                Schedule a Campus Visit

                <ArrowUpRight size={16} />
              </Link>
            </aside>
          </div>
        </Container>
      </section>

      {relatedProgrammes.length > 0 && (
        <section className="related-academic-programmes section-padding">
          <Container>
            <SectionHeading
              title="Explore Other"
              accent="Academic Programmes."
              description="Discover the different stages of education at Ravenwood."
            />

            <div className="related-academic-grid">
              {relatedProgrammes.map((item) => (
                <AcademicCard
                  key={item.id}
                  programme={item}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      <AdmissionCTA />
    </main>
  );
}