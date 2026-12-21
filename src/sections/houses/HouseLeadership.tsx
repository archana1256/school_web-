"use client";

import { useRef } from "react";

import Link from "next/link";

import {
  ArrowUpRight,
  ShieldCheck,
  Users,
  HeartHandshake,
  Compass,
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

const leadershipRoles = [
  {
    title: "House Captains",

    icon: ShieldCheck,

    description:
      "Encouraging student representatives to lead responsibly, support their peers and promote participation.",
  },

  {
    title: "Student Mentorship",

    icon: Users,

    description:
      "Building supportive relationships between students across different academic year groups.",
  },

  {
    title: "Community Service",

    icon: HeartHandshake,

    description:
      "Encouraging compassion, social responsibility and meaningful contributions to the wider community.",
  },

  {
    title: "Personal Responsibility",

    icon: Compass,

    description:
      "Developing confidence, independence and thoughtful decision-making through shared responsibilities.",
  },
];

export default function HouseLeadership() {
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
      className="house-leadership section-padding"
      id="house-leadership"
    >
      <Container>
        <div className="house-leadership-layout">
          <div
            className="house-leadership-visual"
            data-reveal="left"
          >
            <ImageReveal
              src={images.houses.community}
              alt="Illustrative student community and collaboration"
              className="house-leadership-image"
              sizes="(max-width: 900px) 100vw, 45vw"
            />

            <div
              className="house-leadership-border"
              aria-hidden="true"
            />

            <div className="house-leadership-caption">
              <div className="gold-divider" />

              <p>
                Leadership begins with
                responsibility towards others.
              </p>
            </div>
          </div>

          <div
            className="house-leadership-content"
            data-reveal="right"
          >
            <div className="gold-divider" />

            <h2>
              Developing Leaders.

              <span>
                Building Character.
              </span>
            </h2>

            <p className="house-leadership-intro">
              The house system provides
              opportunities for students
              to take responsibility,
              support one another and
              develop leadership qualities
              through everyday experiences.
            </p>

            <div className="house-leadership-roles">
              {leadershipRoles.map(
                (role) => {
                  const Icon = role.icon;

                  return (
                    <article
                      key={role.title}
                      className="house-leadership-role"
                    >
                      <Icon
                        size={28}
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />

                      <div>
                        <h3>{role.title}</h3>

                        <p>
                          {role.description}
                        </p>
                      </div>
                    </article>
                  );
                }
              )}
            </div>

            <Link
              href="/student-life/leadership"
              className="button-outline"
            >
              Explore Student Leadership

              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}