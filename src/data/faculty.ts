import { images } from "@/data/images";

import type { FacultyMember } from "@/types/faculty";

// Demonstration profiles.
// Replace with verified school faculty information.

export const faculty: FacultyMember[] = [
  {
    id: "principal",
    name: "Dr. Eleanor Bennett",
    designation: "School Principal",
    department: "Academic Leadership",
    image: images.faculty.principal,
    description:
      "Committed to creating an inclusive educational environment that nurtures academic excellence, character and independent thinking.",
    featured: true,
  },
  {
    id: "vice-principal",
    name: "Mr. Adrian Mitchell",
    designation: "Vice Principal",
    department: "Academic Administration",
    image: images.faculty.vicePrincipal,
    description:
      "Focused on academic development, student wellbeing and meaningful educational experiences.",
    featured: false,
  },
  {
    id: "science",
    name: "Mr. Daniel Morgan",
    designation: "Head of Science",
    department: "Science Department",
    image: images.faculty.science,
    description:
      "Encouraging scientific curiosity through experimentation, observation and practical learning.",
    featured: true,
  },
  {
    id: "mathematics",
    name: "Ms. Sophia Williams",
    designation: "Head of Mathematics",
    department: "Mathematics Department",
    image: images.faculty.mathematics,
    description:
      "Helping students develop analytical thinking, logical reasoning and confidence in mathematics.",
    featured: true,
  },
  {
    id: "technology",
    name: "Mr. Oliver Hayes",
    designation: "Head of Technology",
    department: "Technology & Innovation",
    image: images.faculty.technology,
    description:
      "Inspiring students to explore programming, robotics and emerging technologies.",
    featured: true,
  },
  {
    id: "humanities",
    name: "Ms. Amelia Clarke",
    designation: "Head of Humanities",
    department: "Humanities Department",
    image: images.faculty.humanities,
    description:
      "Encouraging thoughtful discussion, cultural understanding and independent perspectives.",
    featured: false,
  },
];

export const featuredFaculty = faculty.filter(
  (member) => member.featured
);

export const principal = faculty[0];
