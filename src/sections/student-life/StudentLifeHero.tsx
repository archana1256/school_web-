import PageHero from "@/components/ui/PageHero";

import { images } from "@/data/images";

export default function StudentLifeHero() {
  return (
    <PageHero
      title="Beyond the Classroom."
      accent="Beyond Expectations."
      description="A vibrant school experience where friendships grow, talents emerge and every student discovers new possibilities through sport, creativity, leadership and community."
      image={images.studentLife.hero}
      imageAlt="Illustrative student community enjoying time together"
      imagePosition="center 45%"
      breadcrumbs={[
        {
          label: "Student Life",
        },
      ]}
    />
  );
}