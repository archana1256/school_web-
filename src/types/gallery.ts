export type GalleryCategory =
  | "campus"
  | "learning"
  | "innovation"
  | "sports"
  | "culture"
  | "student-life";

export type GalleryLayout =
  | "landscape"
  | "portrait"
  | "square"
  | "panorama";

export interface GalleryImage {
  id: string;

  title: string;

  description: string;

  image: string;

  alt: string;

  category: GalleryCategory;

  layout: GalleryLayout;

  objectPosition?: string;
}