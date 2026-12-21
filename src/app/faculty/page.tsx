import type { Metadata } from "next";

import FacultyPage from "@/sections/faculty/FacultyPage";

export const metadata: Metadata = {
  title: "Faculty & Academic Leadership",

  description:
    "Meet the academic leadership and educators of Ravenwood International School and discover our approach to teaching, mentorship and student development.",
};

export default function Page() {
  return <FacultyPage />;
}