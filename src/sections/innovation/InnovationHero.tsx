import PageHero from "@/components/ui/PageHero";

import { images } from "@/data/images";

export default function InnovationHero() {
  return (
    <PageHero
      title="Where Curiosity Meets"
      accent="Possibility."
      description="Discover learning environments that encourage scientific exploration, technological innovation, creative thinking and the confidence to turn ideas into reality."
      image={images.labs.hero}
      imageAlt="Illustrative modern scientific laboratory"
      imagePosition="center 45%"
      breadcrumbs={[
        {
          label: "Innovation & Laboratories",
        },
      ]}
    />
  );
}