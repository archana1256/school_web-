import type { Metadata } from "next";

import StudentLifePage from "@/sections/student-life/StudentLifePage";

export const metadata: Metadata = {
  title: "Student Life",

  description:
    "Discover student life at Ravenwood International School through sports, performing arts, creative expression, student clubs, leadership and community experiences.",
};

export default function Page() {
  return <StudentLifePage />;
}