import PageHero from "@/components/ui/PageHero";
import { images } from "@/data/images";

export default function ContactHero() {
  return (
    <PageHero
      title="Every Conversation"
      accent="Begins a Journey."
      description="Whether you are exploring Ravenwood for your child or seeking more information about our school, we would be delighted to hear from you."
      image={images.contact.hero}
      imageAlt="Entrance to Ravenwood International School"
      imagePosition="center"
      breadcrumbs={[
        {
          label: "Contact",
        },
      ]}
    />
  );
}