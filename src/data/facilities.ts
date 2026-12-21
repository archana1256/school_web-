import { images } from "@/data/images";

import type { Facility } from "@/types/facility";

export const facilities: Facility[] = [
  {
    id: "library",

    slug: "library",

    title: "The Grand Library",

    description:
      "A thoughtfully designed space for reading, research, reflection and intellectual discovery.",

    image: images.campus.library,

    imageAlt:
      "Academic library with bookshelves and reading areas",

    href: "/campus/library",

    featured: true,

    highlights: [
      "Dedicated reading spaces",
      "Academic reference resources",
      "Digital learning resources",
      "Independent study areas",
    ],
  },

  {
    id: "laboratories",

    slug: "laboratories",

    title: "Advanced Laboratories",

    description:
      "Purpose-built learning environments that encourage experimentation, scientific inquiry and practical discovery.",

    image: images.labs.science,

    imageAlt:
      "Modern science laboratory",

    href: "/innovation/science",

    featured: true,

    highlights: [
      "Physics experiments",
      "Chemistry practicals",
      "Biological sciences",
      "Practical research activities",
    ],
  },

  {
    id: "smart-classrooms",

    slug: "smart-classrooms",

    title: "Smart Classrooms",

    description:
      "Technology-enabled classrooms designed to make everyday learning engaging, collaborative and interactive.",

    image: images.labs.smartClassroom,

    imageAlt:
      "Contemporary classroom learning environment",

    href: "/innovation/smart-classrooms",

    featured: true,

    highlights: [
      "Interactive learning",
      "Digital teaching resources",
      "Collaborative learning spaces",
      "Multimedia presentations",
    ],
  },

  {
    id: "auditorium",

    slug: "auditorium",

    title: "Performing Arts Auditorium",

    description:
      "A dedicated environment for theatre, music, presentations and creative expression.",

    image: images.campus.auditorium,

    imageAlt:
      "Auditorium and performance space",

    href: "/campus/auditorium",

    featured: false,

    highlights: [
      "Theatre performances",
      "Music programmes",
      "School assemblies",
      "Public speaking activities",
    ],
  },

  {
    id: "sports",

    slug: "sports",

    title: "Sports & Recreation",

    description:
      "Spaces that encourage physical wellbeing, teamwork, discipline and a healthy competitive spirit.",

    image: images.campus.sports,

    imageAlt:
      "Outdoor sports facilities",

    href: "/campus/sports",

    featured: false,

    highlights: [
      "Outdoor sports",
      "Team activities",
      "Physical education",
      "Fitness and wellbeing",
    ],
  },

  {
    id: "gardens",

    slug: "gardens",

    title: "Campus Gardens",

    description:
      "Peaceful outdoor spaces connecting students with nature and providing opportunities for reflection.",

    image: images.campus.gardens,

    imageAlt:
      "Landscaped academic gardens",

    href: "/campus/gardens",

    featured: false,

    highlights: [
      "Landscaped grounds",
      "Outdoor learning",
      "Environmental education",
      "Quiet recreational spaces",
    ],
  },
];

export const featuredFacilities =
  facilities.filter(
    (facility) => facility.featured
  );

export function getFacilityBySlug(
  slug: string
) {
  return facilities.find(
    (facility) => facility.slug === slug
  );
}