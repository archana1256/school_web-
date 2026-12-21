import PageHero from "@/components/ui/PageHero";
import { images } from "@/data/images";

export default function AcademicsHero() {
  return (
    <PageHero
      title="Education with Purpose."
      accent="Learning for Life."
      description="An enriching academic experience that encourages intellectual curiosity, independent thinking, creativity and a lifelong passion for discovery."
      image={images.academics.hero}
      imageAlt="Students engaged in academic learning"
      imagePosition="center 45%"
      breadcrumbs={[
        {
          label: "Academics",
        },
      ]}
    />
  );
}