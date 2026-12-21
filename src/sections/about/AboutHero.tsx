import PageHero from "@/components/ui/PageHero";

import { images } from "@/data/images";

export default function AboutHero() {
  return (
    <PageHero
      title="A Tradition of Excellence."
      accent="A Vision for Tomorrow."
      description="Discover the philosophy, people and values that shape the educational experience at Ravenwood International School."
      image={images.about.hero}
      imageAlt="Illustrative historic academic campus"
      imagePosition="center 45%"
      breadcrumbs={[
        {
          label: "About Us",
        },
      ]}
    />
  );
}