import { images } from "@/data/images";

import type {
  Laboratory,
} from "@/types/laboratory";

export const laboratories: Laboratory[] = [
  {
    id: "robotics-ai",

    slug: "robotics-ai",

    title: "Robotics & Artificial Intelligence",

    description:
      "An environment where students explore robotics, programming, automation and emerging technologies through hands-on projects.",

    image: images.labs.robotics,

    imageAlt:
      "Robotics and technology equipment",

    href: "/innovation/robotics-ai",

    highlights: [
      "Robotics projects",
      "Programming fundamentals",
      "Artificial intelligence concepts",
      "Automation and problem solving",
    ],
  },

  {
    id: "science",

    slug: "science",

    title: "Science Laboratories",

    description:
      "Dedicated spaces for experimentation and practical exploration across physics, chemistry and biological sciences.",

    image: images.labs.science,

    imageAlt:
      "Scientific laboratory equipment",

    href: "/innovation/science",

    highlights: [
      "Physics experiments",
      "Chemistry practicals",
      "Biology investigations",
      "Scientific research skills",
    ],
  },

  {
    id: "computer-lab",

    slug: "computer-lab",

    title: "Computer & Technology Lab",

    description:
      "A modern digital learning environment that encourages computational thinking, programming and responsible technology use.",

    image: images.labs.computer,

    imageAlt:
      "Computer and digital technology workspace",

    href: "/innovation/computer-lab",

    highlights: [
      "Computer science",
      "Coding and development",
      "Digital literacy",
      "Computational thinking",
    ],
  },

  {
    id: "smart-classrooms",

    slug: "smart-classrooms",

    title: "Smart Learning Studios",

    description:
      "Interactive learning spaces combining traditional teaching with modern digital resources and collaborative experiences.",

    image: images.labs.smartClassroom,

    imageAlt:
      "Modern interactive classroom",

    href: "/innovation/smart-classrooms",

    highlights: [
      "Interactive displays",
      "Multimedia learning",
      "Collaborative activities",
      "Digital educational resources",
    ],
  },

  {
    id: "creative-arts",

    slug: "creative-arts",

    title: "Creative Arts Studio",

    description:
      "An inspiring environment for artistic experimentation, visual expression, design and imaginative thinking.",

    image: images.labs.creativeArts,

    imageAlt:
      "Creative art studio materials",

    href: "/innovation/creative-arts",

    highlights: [
      "Painting and illustration",
      "Visual communication",
      "Design thinking",
      "Creative projects",
    ],
  },
];

export function getLaboratoryBySlug(
  slug: string
) {
  return laboratories.find(
    (laboratory) => laboratory.slug === slug
  );
}