import type { Metadata } from "next";

import { notFound } from "next/navigation";

import DetailPage from "@/components/ui/DetailPage";

import {
  facilities,
  getFacilityBySlug,
} from "@/data/facilities";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return facilities.map((facility) => ({
    slug: facility.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const facility = getFacilityBySlug(slug);

  if (!facility) {
    return {
      title: "Facility Not Found",
    };
  }

  return {
    title: facility.title,
    description: facility.description,
  };
}

export default async function CampusFacilityPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const facility = getFacilityBySlug(slug);

  if (!facility) {
    notFound();
  }

  const relatedFacilities = facilities
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <DetailPage
      item={facility}
      parentTitle="Our Campus"
      parentHref="/campus"
      sectionTitle="An Environment Built to Inspire."
      introduction="Our campus brings together traditional academic values and contemporary learning environments. Each space is designed to encourage exploration, collaboration, creativity and the overall development of our students."
      highlightsTitle="Facility Highlights"
      relatedTitle="Discover More of Our Campus"
      relatedItems={relatedFacilities}
    />
  );
}