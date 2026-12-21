"use client";

import { useRef } from "react";

import Container from "@/components/ui/Container";
import SchoolCrest from "@/components/branding/SchoolCrest";
import HouseCrest from "@/components/branding/HouseCrest";

import { houses } from "@/data/houses";

import { useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

export default function HouseSystem() {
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
      className="house-system-section section-padding"
    >
      <Container>
        <div className="house-system-layout">
          <div
            className="house-system-visual"
            data-reveal="left"
          >
            <div
              className="house-system-ring house-system-ring-outer"
              aria-hidden="true"
            />

            <div
              className="house-system-ring house-system-ring-inner"
              aria-hidden="true"
            />

            <div className="house-system-central">
              <SchoolCrest
                className="house-system-school-crest"
              />

              <h3>Ravenwood</h3>

              <p>United in Purpose</p>
            </div>

            {houses.map((house, index) => (
              <div
                key={house.id}
                className={`
                  house-system-emblem
                  house-system-emblem-${index + 1}
                `}
              >
                <HouseCrest
                  symbol={house.symbol}
                  color={house.color}
                  className="house-system-small-crest"
                />

                <span
                  style={{
                    color: house.color,
                  }}
                >
                  {house.name}
                </span>
              </div>
            ))}
          </div>

          <div
            className="house-system-content"
            data-reveal="right"
          >
            <div className="gold-divider" />

            <h2>
              A Place to Belong.

              <span>
                A Reason to Excel.
              </span>
            </h2>

            <p>
              The house system is designed
              to create a sense of belonging
              that extends beyond classrooms
              and academic year groups.
              Each house represents a distinct
              identity, shared values and
              opportunities for personal growth.
            </p>

            <p>
              Through collaborative activities,
              friendly competitions and student
              leadership, the houses encourage
              students to develop confidence,
              responsibility and meaningful
              relationships with their peers.
            </p>

            <p>
              While every house celebrates
              its own character, all four
              are united by Ravenwood's
              commitment to knowledge,
              integrity and discovery.
            </p>

            <div className="house-system-motto">
              <span>
                Different identities.
              </span>

              <span>
                Shared purpose.
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}