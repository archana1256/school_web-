"use client";

import { useRef } from "react";

import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import ImageReveal from "@/components/ui/ImageReveal";

import { images } from "@/data/images";

import { useGSAP } from "@/lib/gsap";

import { useReducedMotion } from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

export default function CampusIntroduction() {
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
      className="campus-introduction section-padding"
    >
      <Container>
        <div className="campus-introduction-grid">
          <div
            className="campus-introduction-visual"
            data-reveal="left"
          >
            <ImageReveal
              src={images.campus.building}
              alt="Illustrative school architecture"
              className="campus-introduction-image"
              sizes="(max-width: 900px) 100vw, 50vw"
            />

            <div
              className="campus-introduction-border"
              aria-hidden="true"
            />
          </div>

          <div
            className="campus-introduction-content"
            data-reveal="right"
          >
            <div className="gold-divider" />

            <h2>
              Designed for Discovery.

              <span>Built for the Future.</span>
            </h2>

            <p>
              A school campus is more than a collection
              of buildings. It is an environment that
              influences how students learn, interact,
              explore and develop their understanding
              of the world.
            </p>

            <p>
              Ravenwood brings together the character
              of traditional academic architecture
              and the possibilities of contemporary
              educational spaces. Our campus concept
              is designed to encourage curiosity,
              collaboration and independent learning.
            </p>

            <p>
              From thoughtfully designed classrooms
              and advanced laboratories to libraries,
              creative studios and outdoor spaces,
              every environment has a role in the
              educational journey.
            </p>

            <Link
              href="/admissions#campus-visit"
              className="button-outline"
            >
              Schedule a Campus Visit

              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}