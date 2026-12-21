"use client";

import { useRef } from "react";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { images } from "@/data/images";
import { useGSAP } from "@/lib/gsap";

import {
  createHeroAnimation,
} from "@/animations/hero.animation";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

export default function Hero() {
  const containerRef =
    useRef<HTMLElement>(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (
        !containerRef.current ||
        reducedMotion
      ) {
        return;
      }

      createHeroAnimation(
        containerRef.current
      );
    },
    {
      scope: containerRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={containerRef}
      className="home-hero"
      aria-labelledby="home-hero-heading"
    >
      {/* Campus Background */}

      <div
        className="home-hero-background"
        data-hero-background
      >
        <picture>
          <source
            media="(max-width: 640px)"
            srcSet={images.hero.mobile}
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.hero.desktop}
            alt="Historic academic campus surrounded by landscaped grounds"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="home-hero-image"
          />
        </picture>
      </div>

      {/* Readability Overlays */}

      <div
        className="home-hero-overlay"
        aria-hidden="true"
      />

      <div
        className="home-hero-bottom-overlay"
        aria-hidden="true"
      />

      {/* Main Content */}

      <div className="site-container home-hero-container">
        <div className="home-hero-content">
          <div
            className="home-hero-divider"
            data-hero-divider
          />

          <h1
            id="home-hero-heading"
            className="home-hero-heading"
            data-hero-heading
          >
            Excellence in
            <br />

            Education.

            <span>
              Inspired by Tradition.
            </span>
          </h1>

          <p
            className="home-hero-description"
            data-hero-description
          >
            A modern international school blending
            timeless values with future-ready
            learning, nurturing young minds to
            discover their fullest potential.
          </p>

          <div
            className="home-hero-actions"
            data-hero-actions
          >
            <Link
              href="/admissions"
              className="button-primary hero-primary-button"
            >
              Admissions Enquiry

              <ArrowUpRight
                size={17}
                strokeWidth={1.6}
              />
            </Link>

            <Link
              href="/campus"
              className="button-outline hero-secondary-button"
            >
              Explore Campus
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}