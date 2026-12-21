"use client";

import {
  useRef,
} from "react";

import type {
  CSSProperties,
} from "react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import HouseCrest from "@/components/branding/HouseCrest";

import { houses } from "@/data/houses";

import { useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

const housePhilosophies: Record<string, string> = {
  lion:
    "Aurelius celebrates the courage to take initiative, the confidence to face challenges and the responsibility to lead with integrity.",

  tree:
    "Sylvan represents thoughtful growth, compassion and the pursuit of wisdom. Its identity encourages patience, understanding and respect for others.",

  eagle:
    "Aether embodies imagination, intellectual curiosity and the freedom to explore new perspectives. It encourages students to question, discover and innovate.",

  sun:
    "Solstice represents consistency, resilience and personal integrity. Its identity celebrates the determination to overcome challenges and pursue meaningful goals.",
};

export default function HouseShowcase() {
  const sectionRef =
    useRef<HTMLElement>(null);

  const reducedMotion =
    useReducedMotion();

  useGSAP(
    () => {
      if (
        !sectionRef.current ||
        reducedMotion
      ) {
        return;
      }

      createRevealAnimations(
        sectionRef.current
      );
    },
    {
      scope: sectionRef,
      dependencies: [reducedMotion],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="house-showcase-section section-padding"
      id="our-houses"
    >
      <Container>
        <SectionHeading
          title="Discover"
          accent="Your House."
          align="center"
          description="Four distinct identities, each celebrating qualities that contribute to a thoughtful, confident and responsible school community."
        />

        <div className="house-showcase-list">
          {houses.map((house, index) => (
            <article
              key={house.id}
              id={house.id}
              className={`
                house-showcase-panel
                ${
                  index % 2 !== 0
                    ? "house-showcase-reversed"
                    : ""
                }
              `}
              style={
                {
                  "--house-color":
                    house.color,

                  "--house-background":
                    house.background,
                } as CSSProperties
              }
              data-reveal="up"
            >
              <div className="house-showcase-heraldry">
                <div
                  className="house-showcase-frame"
                  aria-hidden="true"
                />

                <div
                  className="house-showcase-frame-inner"
                  aria-hidden="true"
                />

                <HouseCrest
                  symbol={house.symbol}
                  color={house.color}
                  className="house-showcase-crest"
                />

                <div className="house-showcase-heraldry-name">
                  {house.name}
                </div>

                <div className="house-showcase-ornament">
                  <span />

                  <span className="house-showcase-diamond" />

                  <span />
                </div>

                <p>{house.motto}</p>
              </div>

              <div className="house-showcase-content">
                <div className="house-showcase-divider" />

                <h2>
                  House {house.name}
                </h2>

                <h3>{house.motto}</h3>

                <p>
                  {house.description}
                </p>

                <p>
                  {
                    housePhilosophies[
                      house.symbol
                    ]
                  }
                </p>

                <div className="house-showcase-values">
                  <h4>Core Values</h4>

                  <div className="house-showcase-value-list">
                    {house.values.map(
                      (value) => (
                        <span key={value}>
                          {value}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}