import PageHero from "@/components/ui/PageHero";

import { images } from "@/data/images";

export default function CampusHero() {
  return (
    <PageHero
      title="An Extraordinary Place"
      accent="to Learn and Grow."
      description="Discover an inspiring educational environment where architectural heritage, contemporary facilities and meaningful learning come together."
      image={images.campus.hero}
      imageAlt="Illustrative historic school campus"
      imagePosition="center 45%"
      breadcrumbs={[
        {
          label: "Our Campus",
        },
      ]}
    />
  );
}