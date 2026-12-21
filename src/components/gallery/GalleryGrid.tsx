"use client";

import {
  useState,
  useMemo,
  useRef,
  useCallback,
} from "react";

import Image from "next/image";

import {
  Maximize2,
  ImageOff,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import GalleryFilter from "./GalleryFilter";
import ImageLightbox from "./ImageLightbox";

import {
  galleryImages,
} from "@/data/gallery";

import type {
  GalleryFilterValue,
} from "@/data/gallery";

import type {
  GalleryImage,
} from "@/types/gallery";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

interface GalleryCardProps {
  image: GalleryImage;

  onOpen: () => void;
}

function GalleryCard({
  image,
  onOpen,
}: GalleryCardProps) {
  const [failed, setFailed] =
    useState(false);

  return (
    <button
      type="button"
      className={`gallery-card gallery-card-${image.layout}`}
      onClick={onOpen}
      aria-label={`View ${image.title}`}
      disabled={failed}
    >
      <div className="gallery-card-image">
        {!failed ? (
          <Image
            src={image.image}
            alt={image.alt}
            fill
            sizes={
              image.layout === "panorama"
                ? "100vw"
                : "(max-width: 640px) 100vw, (max-width: 900px) 50vw, 40vw"
            }
            className="gallery-photograph"
            style={{
              objectPosition:
                image.objectPosition ??
                "center",
            }}
            onError={() =>
              setFailed(true)
            }
          />
        ) : (
          <div className="gallery-image-fallback">
            <ImageOff
              size={34}
              strokeWidth={1.2}
            />

            <span>
              Photograph unavailable
            </span>
          </div>
        )}
      </div>

      <div className="gallery-card-overlay" />

      {!failed && (
        <div className="gallery-card-expand">
          <Maximize2
            size={21}
            strokeWidth={1.4}
          />
        </div>
      )}

      <div className="gallery-card-caption">
        <h3>{image.title}</h3>

        <p>{image.description}</p>
      </div>
    </button>
  );
}

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryFilterValue>("all");

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const gridRef =
    useRef<HTMLDivElement>(null);

  const reducedMotion =
    useReducedMotion();

  const filteredImages = useMemo(
    () => {
      if (activeCategory === "all") {
        return galleryImages;
      }

      return galleryImages.filter(
        (image) =>
          image.category ===
          activeCategory
      );
    },
    [activeCategory]
  );

  useGSAP(
    () => {
      if (
        !gridRef.current ||
        reducedMotion
      ) {
        return;
      }

      const cards =
        gridRef.current.querySelectorAll(
          ".gallery-card"
        );

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.045,
          ease: "power2.out",
        }
      );
    },
    {
      scope: gridRef,
      dependencies: [
        activeCategory,
        reducedMotion,
      ],
      revertOnUpdate: true,
    }
  );

  const closeLightbox =
    useCallback(() => {
      setActiveIndex(null);
    }, []);

  const previousImage =
    useCallback(() => {
      setActiveIndex((current) => {
        if (current === null) {
          return null;
        }

        return (
          current -
          1 +
          filteredImages.length
        ) % filteredImages.length;
      });
    }, [filteredImages.length]);

  const nextImage =
    useCallback(() => {
      setActiveIndex((current) => {
        if (current === null) {
          return null;
        }

        return (
          current + 1
        ) % filteredImages.length;
      });
    }, [filteredImages.length]);

  function changeCategory(
    category: GalleryFilterValue
  ) {
    setActiveIndex(null);

    setActiveCategory(category);
  }

  return (
    <section
      id="gallery-collection"
      className="gallery-collection section-padding"
    >
      <Container>
        <SectionHeading
          title="Every Moment"
          accent="Tells a Story."
          align="center"
          description="Explore the spaces, experiences and everyday moments that shape life within the Ravenwood community."
        />

        <GalleryFilter
          activeCategory={activeCategory}
          onCategoryChange={
            changeCategory
          }
        />

        <div
          ref={gridRef}
          className={`gallery-photography-grid ${
            activeCategory !== "all"
              ? "gallery-grid-filtered"
              : ""
          }`}
        >
          {filteredImages.map(
            (image, index) => (
              <GalleryCard
                key={image.id}
                image={image}
                onOpen={() =>
                  setActiveIndex(index)
                }
              />
            )
          )}
        </div>

        {filteredImages.length === 0 && (
          <p className="gallery-empty">
            No photographs are available
            in this category.
          </p>
        )}

        <div className="gallery-collection-end">
          <span />

          <p>
            Knowledge. Character.
            Discovery.
          </p>

          <span />
        </div>
      </Container>

      {activeIndex !== null && (
        <ImageLightbox
          images={filteredImages}
          activeIndex={activeIndex}
          onClose={closeLightbox}
          onPrevious={previousImage}
          onNext={nextImage}
        />
      )}
    </section>
  );
}