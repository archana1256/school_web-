import AcademicsHero from "./AcademicsHero";
import ProgrammeGrid from "./ProgrammeGrid";
import TeachingMethodology from "./TeachingMethodology";
import Curriculum from "./Curriculum";

import AdmissionCTA from "@/sections/home/AdmissionCTA";
import PageAnimations from "@/components/providers/PageAnimations";

export default function AcademicsPage() {
  return (
    <main className="rw-academics-page">
      <PageAnimations
        typography
        parallax
      >
        <AcademicsHero />

        <ProgrammeGrid />

        <TeachingMethodology />

        <Curriculum />

        <AdmissionCTA />
      </PageAnimations>
    </main>
  );
}