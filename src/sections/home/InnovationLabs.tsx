"use client";

import {
  useRef,
  useState,
} from "react";

import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  Plus,
  Minus,
} from "lucide-react";

import Container from "@/components/ui/Container";

import SectionHeading from
  "@/components/ui/SectionHeading";

import { laboratories } from "@/data/labs";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

export default function InnovationLabs() {
  const sectionRef =
    useRef<HTMLElement>(null);

  const imageRef =
    useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] =
    useState(0);

  const reducedMotion = useReducedMotion();

  const activeLab =
    laboratories[activeIndex];

  useGSAP(
    () => {
      if (
        !imageRef.current ||
        reducedMotion
      ) {
        return;
      }

      gsap.fromTo(
        imageRef.current,
        {
          opacity: 0.35,
          scale: 1.025,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: "power2.out",
        }
      );
    },
    {
      scope: sectionRef,
      dependencies: [
        activeIndex,
        reducedMotion,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="innovation-section section-padding"
    >
      <Container>
        <SectionHeading
          title="Where Curiosity"
          accent="Meets Innovation."
          description="Purpose-built spaces that encourage students to experiment, create and explore the possibilities of tomorrow."
          className="innovation-section-heading"
        />

        <div className="innovation-grid">
          {/* Laboratory Image */}

          <div className="innovation-image">
            <div
              ref={imageRef}
              className="absolute inset-0"
            >
              <Image
                src={activeLab.image}
                alt={activeLab.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 55vw"
                className="object-cover"
              />
            </div>

            <div className="innovation-image-caption">
              <h3>
                {activeLab.title}
              </h3>
            </div>
          </div>

          {/* Laboratory Selector */}

          <div className="innovation-selector">
            {laboratories.map(
              (laboratory, index) => {
                const active =
                  index === activeIndex;

                return (
                  <div
                    key={laboratory.id}
                    className={`innovation-item ${
                      active
                        ? "innovation-item-active"
                        : ""
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        className="innovation-item-trigger"
                        aria-expanded={active}
                        aria-controls={`lab-panel-${laboratory.id}`}
                        onClick={() =>
                          setActiveIndex(index)
                        }
                      >
                        <span>
                          {laboratory.title}
                        </span>

                        {active ? (
                          <Minus
                            size={21}
                            strokeWidth={1.4}
                          />
                        ) : (
                          <Plus
                            size={21}
                            strokeWidth={1.4}
                          />
                        )}
                      </button>
                    </h3>

                    <div
                      id={`lab-panel-${laboratory.id}`}
                      hidden={!active}
                      className="innovation-item-content"
                    >
                      <p>
                        {laboratory.description}
                      </p>

                      <Link
                        href={laboratory.href}
                        className="editorial-link"
                      >
                        Explore Laboratory

                        <ArrowUpRight
                          size={17}
                          strokeWidth={1.5}
                        />
                      </Link>
                    </div>
                  </div>
                );
              }
            )}

            <Link
              href="/innovation"
              className="button-outline innovation-all-link"
            >
              Discover Innovation

              <ArrowUpRight
                size={17}
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}