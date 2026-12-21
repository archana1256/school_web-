import ContactHero from "./ContactHero";
import ContactDetails from "./ContactDetails";
import ContactEnquiry from "./ContactEnquiry";
import CampusLocation from "./CampusLocation";

export default function ContactPage() {
  return (
    <main>
      <ContactHero />

      <ContactDetails />

      <ContactEnquiry />

      <CampusLocation />
    </main>
  );
}