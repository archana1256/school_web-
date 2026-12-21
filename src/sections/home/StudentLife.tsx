"use client";

import { useRef } from "react";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ActivityCard from "@/components/cards/ActivityCard";

import { featuredActivities } from "@/data/studentLife";

import { useGSAP } from "@/lib/gsap";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

export default function StudentLife() {
  const sectionRef = useRef<HTMLElement>(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!sectionRef.current || reducedMotion) {
        return;
      }

      createRevealAnimations(sectionRef.current);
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
      className="student-life-section section-padding"
    >
      <Container>
        <div
          className="student-life-heading"
          data-reveal="up"
        >
          <SectionHeading
            title="Beyond the"
            accent="Classroom."
            description="School life is about discovering passions, developing talents and creating experiences that remain with students long after graduation."
          />

          <Link
            href="/student-life"
            className="button-outline"
          >
            Explore Student Life

            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
            />
          </Link>
        </div>

        <div className="student-life-grid">
          {featuredActivities.map(
            (activity, index) => (
              <div
                key={activity.id}
                className={`student-life-item student-life-item-${index + 1}`}
                data-reveal="up"
                data-reveal-delay={index * 0.08}
              >
                <ActivityCard activity={activity} />
              </div>
            )
          )}
        </div>
      </Container>
    </section>
  );
}