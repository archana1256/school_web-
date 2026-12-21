import FacultyHero from "./FacultyHero";

import PrincipalProfile from "./PrincipalProfile";

import VicePrincipalProfile from "./VicePrincipalProfile";

import FacultyGrid from "./FacultyGrid";

import TeachingPhilosophy from "./TeachingPhilosophy";

import AdmissionCTA from "@/sections/home/AdmissionCTA";

export default function FacultyPage() {
  return (
    <main className="faculty-page">
      <FacultyHero />

      <PrincipalProfile />

      <VicePrincipalProfile />

      <FacultyGrid />

      <TeachingPhilosophy />

      <AdmissionCTA />
    </main>
  );
}