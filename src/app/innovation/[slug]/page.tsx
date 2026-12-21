import type { Metadata } from "next";

import { notFound } from "next/navigation";

import DetailPage from "@/components/ui/DetailPage";

import {
  laboratories,
  getLaboratoryBySlug,
} from "@/data/labs";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return laboratories.map((laboratory) => ({
    slug: laboratory.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const laboratory = getLaboratoryBySlug(slug);

  if (!laboratory) {
    return {
      title: "Laboratory Not Found",
    };
  }

  return {
    title: laboratory.title,
    description: laboratory.description,
  };
}

export default async function LaboratoryPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const laboratory = getLaboratoryBySlug(slug);

  if (!laboratory) {
    notFound();
  }

  const relatedLaboratories = laboratories
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <DetailPage
      item={laboratory}
      parentTitle="Innovation & Laboratories"
      parentHref="/innovation"
      sectionTitle="Where Curiosity Becomes Discovery."
      introduction="Through practical experiences, experimentation and collaborative projects, students are encouraged to explore ideas beyond conventional textbooks. Our approach connects theoretical knowledge with real-world applications, developing creativity, analytical thinking and problem-solving abilities."
      highlightsTitle="Learning Opportunities"
      relatedTitle="Explore More Learning Spaces"
      relatedItems={relatedLaboratories}
    />
  );
}