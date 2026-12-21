import PageHero from "@/components/ui/PageHero";

import { images } from "@/data/images";

export default function HousesHero() {
  return (
    <PageHero
      title="Four Houses."
      accent="One Ravenwood."
      description="A tradition of belonging, character, friendly competition and shared achievement. Discover the identities and values that bring our school community together."
      image={images.houses.hero}
      imageAlt="Illustrative school community and academic campus"
      imagePosition="center 45%"
      breadcrumbs={[
        {
          label: "School Houses",
        },
      ]}
    />
  );
}