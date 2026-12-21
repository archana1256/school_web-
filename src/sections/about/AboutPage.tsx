import AboutHero from "./AboutHero";
import OurStory from "./OurStory";
import VisionMission from "./VisionMission";
import CoreValues from "./CoreValues";
import Leadership from "./Leadership";

import AdmissionCTA from "@/sections/home/AdmissionCTA";

export default function AboutPage() {
  return (
    <main className="about-page">
      <AboutHero />

      <OurStory />

      <VisionMission />

      <CoreValues />

      <Leadership />

      <AdmissionCTA />
    </main>
  );
}