import type { Metadata } from "next";

import GalleryPage from "@/sections/gallery/GalleryPage";

export const metadata: Metadata = {
  title: "Gallery",

  description:
    "Explore the Ravenwood International School gallery, featuring campus architecture, learning environments, innovation, sports, creative expression and student experiences.",
};

export default function Page() {
  return <GalleryPage />;
}