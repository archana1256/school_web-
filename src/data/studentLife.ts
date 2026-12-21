import { images } from "@/data/images";

import type { StudentActivity } from "@/types/activity";

export const studentActivities: StudentActivity[] = [
  {
    id: "sports",
    slug: "sports",
    title: "Sports & Athletics",
    description:
      "Building confidence, teamwork and resilience through physical education and sporting experiences.",
    image: images.studentLife.sports,
    imageAlt: "Students participating in sports",
    href: "/student-life/sports",
    featured: true,
    highlights: [
      "Team sports",
      "Athletics",
      "Physical education",
      "Fitness and wellbeing",
    ],
  },
  {
    id: "performing-arts",
    slug: "performing-arts",
    title: "Music & Performing Arts",
    description:
      "Developing confidence and artistic expression through music, theatre and performance.",
    image: images.studentLife.music,
    imageAlt: "Musical instruments and performance activities",
    href: "/student-life/performing-arts",
    featured: true,
    highlights: [
      "Instrumental music",
      "Vocal music",
      "Theatre",
      "School performances",
    ],
  },
  {
    id: "creative-arts",
    slug: "creative-arts",
    title: "Creative Expression",
    description:
      "Providing opportunities for students to discover their artistic abilities and express original ideas.",
    image: images.studentLife.arts,
    imageAlt: "Creative art materials and activities",
    href: "/student-life/creative-arts",
    featured: true,
    highlights: [
      "Painting",
      "Illustration",
      "Craft",
      "Design projects",
    ],
  },
  {
    id: "clubs",
    slug: "clubs",
    title: "Clubs & Societies",
    description:
      "Connecting students through shared interests, collaborative projects and meaningful experiences.",
    image: images.studentLife.clubs,
    imageAlt: "Students collaborating in group activities",
    href: "/student-life/clubs",
    featured: true,
    highlights: [
      "Science club",
      "Literary club",
      "Technology club",
      "Environmental initiatives",
    ],
  },
  {
    id: "leadership",
    slug: "leadership",
    title: "Student Leadership",
    description:
      "Encouraging responsibility, initiative and active participation within the school community.",
    image: images.studentLife.leadership,
    imageAlt: "Students working together",
    href: "/student-life/leadership",
    featured: false,
    highlights: [
      "Student council",
      "House leadership",
      "Community service",
      "Peer collaboration",
    ],
  },
  {
    id: "events",
    slug: "events",
    title: "School Events",
    description:
      "Creating memorable opportunities to celebrate learning, achievement and community.",
    image: images.studentLife.events,
    imageAlt: "School event and gathering",
    href: "/student-life/events",
    featured: false,
    highlights: [
      "Cultural programmes",
      "Academic exhibitions",
      "Inter-house events",
      "School celebrations",
    ],
  },
];

export const featuredActivities =
  studentActivities.filter(
    (activity) => activity.featured
  );

export function getActivityBySlug(slug: string) {
  return studentActivities.find(
    (activity) => activity.slug === slug
  );
}
