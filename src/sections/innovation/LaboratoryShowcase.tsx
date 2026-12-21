"use client";

import {
  useRef,
  useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronRight,
  Check,
  Bot,
  FlaskConical,
  Monitor,
  Presentation,
  Palette,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { laboratories } from "@/data/labs";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

const laboratoryIcons = {
  "robotics-ai": Bot,
  science: FlaskConical,
  "computer-lab": Monitor,
  "smart-classrooms": Presentation,
  "creative-arts": Palette,
};

export default function LaboratoryShowcase() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const sectionRef =
    useRef<HTMLElement>(null);

  const visualRef =
    useRef<HTMLDivElement>(null);

  const contentRef =
    useRef<HTMLDivElement>(null);

  const reducedMotion =
    useReducedMotion();

  const activeLab =
    laboratories[activeIndex];

  useGSAP(
    () => {
      if (reducedMotion) {
        return;
      }

      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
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
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current,
          {
            opacity: 0,
            y: 12,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
          }
        );
      }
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

  if (!activeLab) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      className="laboratory-showcase section-padding"
      id="laboratories"
    >
      <Container>
        <SectionHeading
          title="Environments"
          accent="for Discovery."
          align="center"
          description="Specialised learning spaces designed to encourage experimentation, independent thinking and meaningful exploration beyond textbooks."
        />

        <div className="laboratory-explorer">
          {/* Laboratory Navigation */}

          <div
            className="laboratory-navigation"
            role="group"
            aria-label="Select a laboratory"
          >
            {laboratories.map(
              (laboratory, index) => {
                const isActive =
                  activeIndex === index;

                const Icon =
                  laboratoryIcons[
                    laboratory.slug as keyof typeof laboratoryIcons
                  ] || FlaskConical;

                return (
                  <button
                    key={laboratory.id}
                    type="button"
                    className={`
                      laboratory-navigation-button
                      ${
                        isActive
                          ? "laboratory-navigation-active"
                          : ""
                      }
                    `}
                    aria-pressed={isActive}
                    aria-controls="laboratory-display"
                    onClick={() =>
                      setActiveIndex(index)
                    }
                  >
                    <Icon
                      size={25}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />

                    <span>
                      {laboratory.title}
                    </span>

                    <ChevronRight
                      size={18}
                      className="laboratory-navigation-arrow"
                      aria-hidden="true"
                    />
                  </button>
                );
              }
            )}
          </div>

          {/* Active Laboratory */}

          <div
            id="laboratory-display"
            className="laboratory-display"
          >
            <div className="laboratory-display-image">
              <div
                ref={visualRef}
                className="laboratory-display-image-inner"
              >
                <Image
                  key={activeLab.image}
                  src={activeLab.image}
                  alt={activeLab.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 65vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div
              ref={contentRef}
              className="laboratory-display-content"
            >
              <div className="gold-divider" />

              <h2>{activeLab.title}</h2>

              <p>{activeLab.description}</p>

              <ul className="laboratory-highlights">
                {activeLab.highlights.map(
                  (highlight) => (
                    <li key={highlight}>
                      <Check
                        size={17}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                      <span>{highlight}</span>
                    </li>
                  )
                )}
              </ul>

              <Link
                href={activeLab.href}
                className="button-outline"
              >
                Explore Laboratory

                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}