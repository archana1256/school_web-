import HousesHero from "./HousesHero";

import HouseSystem from "./HouseSystem";

import HouseShowcase from "./HouseShowcase";

import HouseCompetitions from "./HouseCompetitions";

import HouseLeadership from "./HouseLeadership";

import AdmissionCTA from "@/sections/home/AdmissionCTA";

export default function HousesPage() {
  return (
    <main className="houses-page">
      <HousesHero />

      <HouseSystem />

      <HouseShowcase />

      <HouseCompetitions />

      <HouseLeadership />

      <AdmissionCTA />
    </main>
  );
}