"use client";

import {
  galleryCategories,
} from "@/data/gallery";

import type {
  GalleryFilterValue,
} from "@/data/gallery";

interface GalleryFilterProps {
  activeCategory: GalleryFilterValue;

  onCategoryChange: (
    category: GalleryFilterValue
  ) => void;
}

export default function GalleryFilter({
  activeCategory,
  onCategoryChange,
}: GalleryFilterProps) {
  return (
    <div
      className="gallery-filter"
      role="group"
      aria-label="Filter gallery photographs"
    >
      {galleryCategories.map((category) => {
        const isActive =
          activeCategory === category.value;

        return (
          <button
            key={category.value}
            type="button"
            aria-pressed={isActive}
            className={`gallery-filter-button ${
              isActive
                ? "gallery-filter-active"
                : ""
            }`}
            onClick={() =>
              onCategoryChange(
                category.value
              )
            }
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}