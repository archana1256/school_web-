"use client";

import { useRef } from "react";

import Link from "next/link";

import {
  ArrowUpRight,
  Monitor,
  BookOpen,
  Users,
  Layers,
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

const classroomFeatures = [
  {
    title: "Interactive Learning",
    icon: Monitor,
    description:
      "Digital learning resources that help explain complex academic concepts.",
  },
  {
    title: "Multimedia Education",
    icon: BookOpen,
    description:
      "Visual demonstrations and educational content that complement traditional teaching.",
  },
  {
    title: "Collaborative Spaces",
    icon: Users,
    description:
      "Learning environments that encourage discussion, teamwork and shared exploration.",
  },
  {
    title: "Integrated Technology",
    icon: Layers,
    description:
      "Appropriate technology that supports classroom learning rather than replacing meaningful teaching.",
  },
];

export default function SmartClassrooms() {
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
      className="smart-classrooms-section section-padding"
      id="smart-classrooms"
    >
      <Container>
        <div className="smart-classrooms-layout">
          <div
            className="smart-classrooms-content"
            data-reveal="left"
          >
            <div className="gold-divider" />

            <h2>
              Beyond Traditional

              <span>Classrooms.</span>
            </h2>

            <p className="smart-classrooms-intro">
              Technology becomes truly valuable
              when it makes learning more meaningful.
              Our approach to smart classrooms
              brings together thoughtful teaching,
              interactive resources and opportunities
              for active student participation.
            </p>

            <div className="smart-classrooms-features">
              {classroomFeatures.map(
                (feature) => {
                  const Icon = feature.icon;

                  return (
                    <article
                      key={feature.title}
                      className="smart-classroom-feature"
                    >
                      <Icon
                        size={29}
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />

                      <div>
                        <h3>{feature.title}</h3>

                        <p>
                          {feature.description}
                        </p>
                      </div>
                    </article>
                  );
                }
              )}
            </div>

            <Link
              href="/innovation/smart-classrooms"
              className="button-outline"
            >
              Explore Smart Learning Studios

              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div
            className="smart-classrooms-visual"
            data-reveal="right"
          >
            <ImageReveal
              src={images.labs.smartClassroom}
              alt="Illustrative interactive classroom learning environment"
              className="smart-classrooms-image"
              sizes="(max-width: 900px) 100vw, 50vw"
            />

            <div
              className="smart-classrooms-image-border"
              aria-hidden="true"
            />

            <div className="smart-classrooms-caption">
              <div className="gold-divider" />

              <p>
                Technology in service
                of meaningful education.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}