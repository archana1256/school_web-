import PageHero from "@/components/ui/PageHero";
import { images } from "@/data/images";

export default function AdmissionsHero() {
  return (
    <PageHero
      title="A Remarkable Future."
      accent="Begins Here."
      description="Discover an education that nurtures curiosity, develops character and empowers every student to pursue their individual potential."
      image={images.admissions.hero}
      imageAlt="Illustrative Ravenwood school learning environment"
      imagePosition="center 45%"
      breadcrumbs={[
        {
          label: "Admissions",
        },
      ]}
    />
  );
}