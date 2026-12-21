"use client";

import { useRef } from "react";

import Image from "next/image";

import { ArrowDown } from "lucide-react";

import Container from "@/components/ui/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";

import { images } from "@/data/images";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

export default function GalleryHero() {
  const sectionRef =
    useRef<HTMLElement>(null);

  const imageRef =
    useRef<HTMLDivElement>(null);

  const contentRef =
    useRef<HTMLDivElement>(null);

  const reducedMotion =
    useReducedMotion();

  useGSAP(
    () => {
      if (
        !sectionRef.current ||
        !imageRef.current ||
        !contentRef.current ||
        reducedMotion
      ) {
        return;
      }

      const elements =
        contentRef.current.querySelectorAll(
          "[data-gallery-intro]"
        );

      gsap.fromTo(
        elements,
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          stagger: 0.13,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        imageRef.current,
        {
          scale: 1.05,
          yPercent: 0,
        },
        {
          scale: 1.05,
          yPercent: 10,
          ease: "none",

          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    {
      scope: sectionRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  function scrollToGallery() {
    document
      .getElementById("gallery-collection")
      ?.scrollIntoView({
        behavior: reducedMotion
          ? "instant"
          : "smooth",
      });
  }

  return (
    <section
      ref={sectionRef}
      className="gallery-hero"
    >
      <div
        ref={imageRef}
        className="gallery-hero-background"
      >
        <Image
          src={images.campus.hero}
          alt="Illustrative Ravenwood campus architecture"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="gallery-hero-overlay" />

      <Container className="gallery-hero-container">
        <Breadcrumb
          items={[
            {
              label: "Gallery",
            },
          ]}
        />

        <div
          ref={contentRef}
          className="gallery-hero-content"
        >
          <div
            className="gold-divider"
            data-gallery-intro
          />

          <h1 data-gallery-intro>
            Life Through

            <span>Our Lens.</span>
          </h1>

          <p data-gallery-intro>
            A collection of moments,
            experiences and discoveries
            that reflect the spirit of
            Ravenwood.
          </p>

          <button
            type="button"
            className="gallery-scroll-button"
            onClick={scrollToGallery}
            data-gallery-intro
          >
            <span className="gallery-scroll-icon">
              <ArrowDown
                size={22}
                strokeWidth={1.4}
              />
            </span>

            <span>Explore the Gallery</span>
          </button>
        </div>
      </Container>

      <div
        className="gallery-hero-side-text"
        aria-hidden="true"
      >
        Moments Worth Remembering
      </div>
    </section>
  );
}