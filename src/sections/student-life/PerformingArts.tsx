"use client";

import { useRef } from "react";

import Link from "next/link";

import {
  ArrowUpRight,
  Music,
  Drama,
  Palette,
  PenTool,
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

const creativeDisciplines = [
  {
    title: "Music",
    icon: Music,
    description:
      "Vocal expression, instrumental exploration and collaborative performances.",
  },
  {
    title: "Drama & Theatre",
    icon: Drama,
    description:
      "Storytelling, stage performance and confident creative communication.",
  },
  {
    title: "Visual Arts",
    icon: Palette,
    description:
      "Painting, illustration and artistic experimentation.",
  },
  {
    title: "Creative Design",
    icon: PenTool,
    description:
      "Imagination, visual thinking and original creative projects.",
  },
];

export default function PerformingArts() {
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
      className="student-performing-arts section-padding"
      id="performing-arts"
    >
      <Container>
        <div className="performing-arts-layout">
          <div
            className="performing-arts-visual"
            data-reveal="left"
          >
            <ImageReveal
              src={images.studentLife.music}
              alt="Illustrative musical instruments and performing arts environment"
              className="performing-arts-main-image"
              sizes="(max-width: 900px) 100vw, 45vw"
            />

            <div className="performing-arts-secondary">
              <ImageReveal
                src={images.studentLife.arts}
                alt="Illustrative creative art materials and artistic activities"
                className="performing-arts-secondary-image"
                sizes="(max-width: 900px) 50vw, 25vw"
              />
            </div>

            <div
              className="performing-arts-frame"
              aria-hidden="true"
            />
          </div>

          <div
            className="performing-arts-content"
            data-reveal="right"
          >
            <div className="gold-divider" />

            <h2>
              Where Imagination

              <span>
                Finds Its Voice.
              </span>
            </h2>

            <p>
              Creative expression encourages
              students to communicate ideas,
              explore emotions and discover
              new perspectives through music,
              theatre, art and design.
            </p>

            <div className="performing-arts-disciplines">
              {creativeDisciplines.map(
                (discipline) => {
                  const Icon =
                    discipline.icon;

                  return (
                    <article
                      key={discipline.title}
                      className="performing-arts-discipline"
                    >
                      <Icon
                        size={27}
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />

                      <div>
                        <h3>
                          {discipline.title}
                        </h3>

                        <p>
                          {
                            discipline.description
                          }
                        </p>
                      </div>
                    </article>
                  );
                }
              )}
            </div>

            <div className="performing-arts-actions">
              <Link
                href="/student-life/performing-arts"
                className="button-outline"
              >
                Performing Arts

                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="/student-life/creative-arts"
                className="editorial-link"
              >
                Creative Arts

                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}