import type { Metadata } from "next";

import AdmissionsPage from "@/sections/admissions/AdmissionsPage";

export const metadata: Metadata = {
  title: "Admissions",

  description:
    "Begin your journey at Ravenwood International School. Explore our admission process, eligibility requirements, application form and campus visit opportunities.",
};

export default function Page() {
  return <AdmissionsPage />;
}