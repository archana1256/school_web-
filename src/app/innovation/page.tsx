import type { Metadata } from "next";

import InnovationPage from "@/sections/innovation/InnovationPage";

export const metadata: Metadata = {
  title: "Innovation & Laboratories",

  description:
    "Explore robotics, artificial intelligence, scientific laboratories, computer technology, smart classrooms and creative learning at Ravenwood International School.",
};

export default function Page() {
  return <InnovationPage />;
}