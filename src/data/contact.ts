import { siteConfig } from "@/config/site.config";

export const contactDetails = {
  schoolName: siteConfig.name,

  address:
    siteConfig.contact.address || "Campus address to be announced",

  phone: siteConfig.contact.phone,

  email: siteConfig.contact.email,

  admissionsEmail: siteConfig.contact.admissionsEmail,

  whatsapp: siteConfig.contact.whatsapp,

  officeHours: [
    {
      days: "Monday – Friday",
      hours: "8:00 AM – 4:30 PM",
    },
    {
      days: "Saturday",
      hours: "9:00 AM – 1:00 PM",
    },
    {
      days: "Sunday",
      hours: "Closed",
    },
  ],
};

export const enquirySubjects = [
  "General Enquiry",
  "Admissions",
  "Academic Programmes",
  "Campus Visit",
  "Student Facilities",
  "Career Opportunities",
  "Other",
];

export const contactDepartments = [
  {
    id: "admissions",
    title: "Admissions Office",
    description:
      "For admission enquiries, eligibility, application procedures and campus visits.",
    email: siteConfig.contact.admissionsEmail,
  },
  {
    id: "administration",
    title: "School Administration",
    description:
      "For general information, school policies and administrative assistance.",
    email: siteConfig.contact.email,
  },
  {
    id: "academic",
    title: "Academic Office",
    description:
      "For curriculum information, academic programmes and learning opportunities.",
    email: siteConfig.contact.email,
  },
];