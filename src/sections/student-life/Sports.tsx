"use client";

import { useRef } from "react";

import Link from "next/link";

import {
  ArrowUpRight,
  Trophy,
  Target,
  Activity,
  Users,
} from "lucide-react";

import Container from "@/components/ui/Container";
import ImageReveal from "@/components/ui/ImageReveal";

import { images } from "@/data/images";

import { useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

const sportsCategories = [
  {
    title: "Outdoor Sports",
    icon: Trophy,
    description:
      "Football, cricket and team-based outdoor sporting activities.",
  },
  {
    title: "Athletics",
    icon: Activity,
    description:
      "Track and field activities that develop endurance, coordination and discipline.",
  },
  {
    title: "Indoor Games",
    icon: Target,
    description:
      "Activities that encourage concentration, strategy and healthy competition.",
  },
  {
    title: "Team Development",
    icon: Users,
    description:
      "Collaborative sporting experiences that encourage leadership and teamwork.",
  },
];

export default function Sports() {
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
      className="student-sports section-padding"
      id="sports"
    >
      <Container>
        <div className="student-sports-heading">
          <div data-reveal="left">
            <div className="gold-divider" />

            <h2>
              Play with Purpose.

              <span>
                Compete with Character.
              </span>
            </h2>
          </div>

          <div
            className="student-sports-intro"
            data-reveal="right"
          >
            <p>
              Sports encourage physical
              wellbeing, determination,
              teamwork and resilience.
              Students are encouraged to
              participate, challenge themselves
              and celebrate collective achievement.
            </p>

            <Link
              href="/student-life/sports"
              className="editorial-link"
            >
              Explore Sports & Athletics

              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div
          className="student-sports-visual"
          data-reveal="up"
        >
          <ImageReveal
            src={images.studentLife.sports}
            alt="Illustrative sporting activities and athletic facilities"
            className="student-sports-image"
            sizes="100vw"
          />

          <div className="student-sports-overlay" />

          <div className="student-sports-caption">
            <h3>
              Strength. Discipline.
              Sportsmanship.
            </h3>
          </div>
        </div>

        <div className="student-sports-grid">
          {sportsCategories.map(
            (category, index) => {
              const Icon = category.icon;

              return (
                <article
                  key={category.title}
                  className="student-sports-item"
                  data-reveal="up"
                  data-reveal-delay={
                    index * 0.08
                  }
                >
                  <Icon
                    size={30}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />

                  <h3>{category.title}</h3>

                  <p>
                    {category.description}
                  </p>
                </article>
              );
            }
          )}
        </div>
      </Container>
    </section>
  );
}