import StudentLifeHero from "./StudentLifeHero";

import StudentExperience from "./StudentExperience";

import Sports from "./Sports";

import PerformingArts from "./PerformingArts";

import Clubs from "./Clubs";

import StudentActivities from "./StudentActivities";

import AdmissionCTA from "@/sections/home/AdmissionCTA";

export default function StudentLifePage() {
  return (
    <main className="student-life-page">
      <StudentLifeHero />

      <StudentExperience />

      <Sports />

      <PerformingArts />

      <Clubs />

      <StudentActivities />

      <AdmissionCTA />
    </main>
  );
}