import type { NavigationItem } from "@/types/navigation";

export const navigation: NavigationItem[] = [
  {
    label: "Home",
    href: "/",
  },

  {
    label: "About Us",
    href: "/about",
  },

  {
    label: "Academics",
    href: "/academics",

    children: [
      {
        label: "Early Years",
        href: "/academics/early-years",
      },
      {
        label: "Primary School",
        href: "/academics/primary-school",
      },
      {
        label: "Middle School",
        href: "/academics/middle-school",
      },
      {
        label: "Senior Secondary",
        href: "/academics/senior-secondary",
      },
    ],
  },

  {
    label: "Campus",
    href: "/campus",

    children: [
      {
        label: "Explore Campus",
        href: "/campus",
      },
      {
        label: "Grand Library",
        href: "/campus/library",
      },
      {
        label: "Auditorium",
        href: "/campus/auditorium",
      },
      {
        label: "Sports Facilities",
        href: "/campus/sports",
      },
      {
        label: "Gallery",
        href: "/gallery",
      },
    ],
  },

  {
    label: "Innovation",
    href: "/innovation",

    children: [
      {
        label: "Robotics & AI",
        href: "/innovation/robotics-ai",
      },
      {
        label: "Science Laboratories",
        href: "/innovation/science",
      },
      {
        label: "Computer Lab",
        href: "/innovation/computer-lab",
      },
      {
        label: "Smart Classrooms",
        href: "/innovation/smart-classrooms",
      },
      {
        label: "Creative Arts",
        href: "/innovation/creative-arts",
      },
      
  
    ],
  },

  {
    label: "Faculty",
    href: "/faculty",
  },

  {
    label: "Student Life",
    href: "/student-life",

    children: [
      {
        label: "Student Life",
        href: "/student-life",
      },
      {
        label: "Our Houses",
        href: "/houses",
      },
      {
        label: "Sports",
        href: "/student-life/sports",
      },
      {
        label: "Performing Arts",
        href: "/student-life/performing-arts",
      },
      {
        label: "Student Clubs",
        href: "/student-life/clubs",
      },
    ],
  },

  {
    label: "Contact",
    href: "/contact",
  },
];

export const admissionLink = {
  label: "Apply Now",
  href: "/admissions",
};