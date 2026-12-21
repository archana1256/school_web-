import { images } from "@/data/images";

import type {
  GalleryCategory,
  GalleryImage,
} from "@/types/gallery";

export type GalleryFilterValue =
  | "all"
  | GalleryCategory;

export const galleryCategories: {
  label: string;
  value: GalleryFilterValue;
}[] = [
  {
    label: "All Moments",
    value: "all",
  },
  {
    label: "Campus",
    value: "campus",
  },
  {
    label: "Learning",
    value: "learning",
  },
  {
    label: "Innovation",
    value: "innovation",
  },
  {
    label: "Sports",
    value: "sports",
  },
  {
    label: "Culture & Arts",
    value: "culture",
  },
  {
    label: "Student Life",
    value: "student-life",
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "ravenwood-campus",
    title: "The Ravenwood Campus",
    description:
      "An architectural setting inspired by timeless academic traditions.",
    image: images.gallery.campus,
    alt: "Illustrative academic campus architecture",
    category: "campus",
    layout: "landscape",
    objectPosition: "center",
  },

  {
    id: "school-library",
    title: "A World of Knowledge",
    description:
      "Quiet spaces for reading, research and independent discovery.",
    image: images.gallery.library,
    alt: "Academic library and reading spaces",
    category: "learning",
    layout: "portrait",
    objectPosition: "center",
  },

  {
    id: "science-laboratory",
    title: "The Spirit of Discovery",
    description:
      "Scientific exploration through experimentation and practical learning.",
    image: images.gallery.laboratory,
    alt: "Scientific laboratory environment",
    category: "innovation",
    layout: "square",
  },

  {
    id: "sports-ground",
    title: "Beyond the Finish Line",
    description:
      "Developing determination, teamwork and sportsmanship.",
    image: images.gallery.sports,
    alt: "Sporting activities",
    category: "sports",
    layout: "landscape",
  },

  {
    id: "school-gardens",
    title: "A Moment of Quiet",
    description:
      "Natural surroundings that encourage reflection and wellbeing.",
    image: images.gallery.gardens,
    alt: "Landscaped gardens and green spaces",
    category: "campus",
    layout: "panorama",
  },

  {
    id: "smart-classroom",
    title: "Learning Without Limits",
    description:
      "Interactive environments that encourage curiosity and collaboration.",
    image: images.gallery.classroom,
    alt: "Classroom learning environment",
    category: "learning",
    layout: "landscape",
  },

  {
    id: "creative-studio",
    title: "The Art of Expression",
    description:
      "Exploring imagination through visual arts and creative projects.",
    image: images.gallery.arts,
    alt: "Creative arts and artistic materials",
    category: "culture",
    layout: "portrait",
  },

  {
    id: "robotics-lab",
    title: "Building Tomorrow",
    description:
      "Exploring robotics, technology and innovative ideas.",
    image: images.gallery.robotics,
    alt: "Robotics and technology",
    category: "innovation",
    layout: "square",
  },

  {
    id: "student-community",
    title: "Together We Grow",
    description:
      "Friendships, shared experiences and a sense of belonging.",
    image: images.gallery.studentLife,
    alt: "Illustrative student community",
    category: "student-life",
    layout: "landscape",
  },

  {
    id: "music-studio",
    title: "Finding a Voice",
    description:
      "Creative confidence through music and performance.",
    image: images.gallery.music,
    alt: "Music and performing arts",
    category: "culture",
    layout: "landscape",
  },

  {
    id: "football",
    title: "The Beautiful Game",
    description:
      "Learning the importance of teamwork and healthy competition.",
    image: images.gallery.football,
    alt: "Football and sporting facilities",
    category: "sports",
    layout: "square",
  },

  {
    id: "school-events",
    title: "Moments That Matter",
    description:
      "Celebrating shared experiences and community participation.",
    image: images.gallery.events,
    alt: "Event and performance environment",
    category: "student-life",
    layout: "panorama",
  },

  {
    id: "computer-laboratory",
    title: "Ideas Into Innovation",
    description:
      "Exploring computational thinking and digital possibilities.",
    image: images.gallery.computer,
    alt: "Computer and technology workspace",
    category: "innovation",
    layout: "landscape",
  },

  {
    id: "student-leadership",
    title: "Learning to Lead",
    description:
      "Developing confidence, responsibility and independent thinking.",
    image: images.gallery.leadership,
    alt: "Collaborative group activities",
    category: "student-life",
    layout: "square",
  },

  {
    id: "learning-spaces",
    title: "Spaces to Inspire",
    description:
      "Thoughtfully designed environments for meaningful learning.",
    image: images.gallery.learningSpaces,
    alt: "Academic learning space",
    category: "learning",
    layout: "landscape",
  },
];