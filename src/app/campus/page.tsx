import type { Metadata } from "next";

import CampusPage from "@/sections/campus/CampusPage";

export const metadata: Metadata = {
  title: "Our Campus",

  description:
    "Explore the campus, library, laboratories, smart classrooms, sports facilities and learning environments of Ravenwood International School.",
};

export default function Page() {
  return <CampusPage />;
}