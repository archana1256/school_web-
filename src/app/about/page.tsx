import type { Metadata } from "next";

import AboutPage from "@/sections/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us",

  description:
    "Discover the educational philosophy, vision, mission, core values and leadership of Ravenwood International School.",
};

export default function Page() {
  return <AboutPage />;
}