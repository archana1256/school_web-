import type { Metadata } from "next";

import HousesPage from "@/sections/houses/HousesPage";

export const metadata: Metadata = {
  title: "School Houses",

  description:
    "Discover Aurelius, Sylvan, Aether and Solstice, the four houses of Ravenwood International School, celebrating character, leadership, creativity and community.",
};

export default function Page() {
  return <HousesPage />;
}