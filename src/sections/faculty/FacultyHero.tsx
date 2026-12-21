import PageHero from "@/components/ui/PageHero";

import { images } from "@/data/images";

export default function FacultyHero() {
  return (
    <PageHero
      title="Exceptional Educators."
      accent="Extraordinary Influence."
      description="Meet the educators and academic leaders who nurture curiosity, encourage independent thinking and inspire students to realise their potential."
      image={images.faculty.hero}
      imageAlt="Illustrative academic teaching environment"
      imagePosition="center 40%"
      breadcrumbs={[
        {
          label: "Our Faculty",
        },
      ]}
    />
  );
}