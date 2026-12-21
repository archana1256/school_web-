"use client";

import { useRef } from "react";

import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import {
  studentActivities,
} from "@/data/studentLife";

import { useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

export default function StudentActivities() {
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
      className="student-activities-directory section-padding"
      id="activities"
    >
      <Container>
        <SectionHeading
          title="A World of"
          accent="Possibilities."
          align="center"
          description="Explore the experiences that encourage students to discover their talents, develop their character and become active members of the school community."
        />

        <div className="student-activities-directory-grid">
          {studentActivities.map(
            (activity, index) => (
              <article
                key={activity.id}
                className="student-directory-card"
                data-reveal="up"
                data-reveal-delay={
                  (index % 3) * 0.08
                }
              >
                <Link
                  href={activity.href}
                  className="student-directory-image-link"
                  aria-label={`Explore ${activity.title}`}
                >
                  <div className="student-directory-image">
                    <Image
                      src={activity.image}
                      alt={activity.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </Link>

                <div className="student-directory-content">
                  <h3>{activity.title}</h3>

                  <p>
                    {activity.description}
                  </p>

                  <Link
                    href={activity.href}
                    className="editorial-link"
                  >
                    Explore Activity

                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            )
          )}
        </div>
      </Container>
    </section>
  );
}