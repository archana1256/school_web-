import InnovationHero from "./InnovationHero";
import LaboratoryShowcase from "./LaboratoryShowcase";
import SmartClassrooms from "./SmartClassrooms";
import CreativeLearning from "./CreativeLearning";

import AdmissionCTA from "@/sections/home/AdmissionCTA";
import PageAnimations from "@/components/providers/PageAnimations";

export default function InnovationPage() {
  return (
    <main className="innovation-page">
      <PageAnimations
        labs
        parallax
        typography
      >
        <InnovationHero />

        <LaboratoryShowcase />

        <SmartClassrooms />

        <CreativeLearning />

        <AdmissionCTA />
      </PageAnimations>
    </main>
  );
}