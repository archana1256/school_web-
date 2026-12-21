import type { Metadata } from "next";

import AcademicsPage from "@/sections/academics/AcademicsPage";

export const metadata: Metadata = {
  title: "Academics",

  description:
    "Explore Ravenwood International School's academic programmes, teaching methodology and curriculum, from Early Years to Senior Secondary education.",
};

export default function Page() {
  return <AcademicsPage />;
}