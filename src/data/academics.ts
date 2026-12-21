import { images } from "@/data/images";

import type {
  AcademicProgramme,
} from "@/types/academic";

export const academicProgrammes:
  AcademicProgramme[] = [
  {
    id: "early-years",

    slug: "early-years",

    title: "Early Years",

    level: "Pre-Primary",

    description:
      "A nurturing beginning that encourages curiosity, imagination and discovery through meaningful play.",

    image: images.academics.earlyYears,

    imageAlt:
      "Young learners exploring educational activities",

    href: "/academics/early-years",

    highlights: [
      "Play-based learning",
      "Language development",
      "Creative expression",
      "Social development",
    ],
  },

  {
    id: "primary-school",

    slug: "primary-school",

    title: "Primary School",

    level: "Grades I – V",

    description:
      "Building strong academic foundations while encouraging creativity, confidence and independent thinking.",

    image: images.academics.primary,

    imageAlt:
      "Primary school learning activities",

    href: "/academics/primary-school",

    highlights: [
      "Foundational literacy",
      "Mathematical understanding",
      "Environmental awareness",
      "Creative learning",
    ],
  },

  {
    id: "middle-school",

    slug: "middle-school",

    title: "Middle School",

    level: "Grades VI – VIII",

    description:
      "Encouraging deeper understanding, critical thinking and intellectual exploration across disciplines.",

    image: images.academics.middle,

    imageAlt:
      "Middle school classroom learning",

    href: "/academics/middle-school",

    highlights: [
      "Scientific exploration",
      "Project-based learning",
      "Critical thinking",
      "Technology integration",
    ],
  },

  {
    id: "senior-secondary",

    slug: "senior-secondary",

    title: "Secondary & Senior Secondary",

    level: "Grades IX – XII",

    description:
      "Preparing students for higher education and future opportunities through focused academic development.",

    image: images.academics.senior,

    imageAlt:
      "Senior students collaborating on academic work",

    href: "/academics/senior-secondary",

    highlights: [
      "Advanced subject learning",
      "Career exploration",
      "Research and projects",
      "Higher education preparation",
    ],
  },
];

export function getAcademicProgramme(
  slug: string
) {
  return academicProgrammes.find(
    (programme) => programme.slug === slug
  );
}