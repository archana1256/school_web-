import CampusHero from "./CampusHero";
import CampusIntroduction from "./CampusIntroduction";
import FacilitiesGrid from "./FacilitiesGrid";
import CampusExperience from "./CampusExperience";

import AdmissionCTA from "@/sections/home/AdmissionCTA";
import PageAnimations from "@/components/providers/PageAnimations";

export default function CampusPage() {
  return (
    <main className="campus-page">
      <PageAnimations
        campus
        parallax
        typography
      >
        <CampusHero />

        <CampusIntroduction />

        <FacilitiesGrid />

        <CampusExperience />

        <AdmissionCTA />
      </PageAnimations>
    </main>
  );
}