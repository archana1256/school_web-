import GalleryHero from "./GalleryHero";

import GalleryGrid from "@/components/gallery/GalleryGrid";

import GalleryStory from "./GalleryStory";

import AdmissionCTA from "@/sections/home/AdmissionCTA";

export default function GalleryPage() {
  return (
    <main className="gallery-page">
      <GalleryHero />

      <GalleryGrid />

      <GalleryStory />

      <AdmissionCTA />
    </main>
  );
}