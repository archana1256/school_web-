import type { Metadata } from "next";

import ContactPage from "@/sections/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us",

  description:
    "Connect with Ravenwood International School for admissions, academic enquiries, campus visits and general information.",
};

export default function Page() {
  return <ContactPage />;
}