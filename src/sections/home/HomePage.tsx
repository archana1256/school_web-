import Hero from "./Hero";
import FeatureStrip from "./FeatureStrip";
import SchoolIntroduction from "./SchoolIntroduction";
import CampusShowcase from "./CampusShowcase";
import AcademicProgrammes from "./AcademicProgrammes";
import InnovationLabs from "./InnovationLabs";
import SchoolHouses from "./SchoolHouses";
import FacultyShowcase from "./FacultyShowcase";
import StudentLife from "./StudentLife";
import PrincipalsMessage from "./PrincipalsMessage";
import VirtualTour from "./VirtualTour";
import AdmissionCTA from "./AdmissionCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <FeatureStrip />

      <SchoolIntroduction />

      <CampusShowcase />

      <AcademicProgrammes />

      <InnovationLabs />

      <SchoolHouses />

      <FacultyShowcase />

      <StudentLife />

      <PrincipalsMessage />

      <VirtualTour />

      <AdmissionCTA />
    </main>
  );
}