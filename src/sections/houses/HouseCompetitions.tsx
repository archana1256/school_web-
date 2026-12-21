"use client";

import { useRef } from "react";

import Link from "next/link";

import {
  ArrowUpRight,
  Trophy,
  BookOpen,
  Palette,
  Lightbulb,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageReveal from "@/components/ui/ImageReveal";

import { images } from "@/data/images";

import { useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

import {
  createRevealAnimations,
} from "@/animations/reveal.animation";

const competitions = [
  {
    id: "sports",

    title: "Sports & Athletics",

    icon: Trophy,

    image: images.studentLife.sports,

    imageAlt:
      "Illustrative school sporting activities",

    description:
      "Opportunities to develop teamwork, discipline, resilience and sportsmanship through individual and team sporting activities.",

    activities: [
      "Athletics",
      "Football",
      "Team sports",
      "Indoor games",
    ],

    href: "/student-life/sports",
  },

  {
    id: "academics",

    title: "Academic Challenges",

    icon: BookOpen,

    image: images.academics.curriculum,

    imageAlt:
      "Books and academic learning materials",

    description:
      "Activities that encourage intellectual curiosity, confident communication, logical reasoning and collaborative problem-solving.",

    activities: [
      "Debates",
      "Academic quizzes",
      "Public speaking",
      "Mathematics challenges",
    ],

    href: "/academics",
  },

  {
    id: "arts",

    title: "Creative & Performing Arts",

    icon: Palette,

    image: images.studentLife.arts,

    imageAlt:
      "Illustrative creative arts activities",

    description:
      "A platform for students to express their imagination, discover artistic interests and collaborate through creative disciplines.",

    activities: [
      "Music",
      "Drama",
      "Visual arts",
      "Creative writing",
    ],

    href: "/student-life/creative-arts",
  },

  {
    id: "innovation",

    title: "Innovation & Discovery",

    icon: Lightbulb,

    image: images.labs.robotics,

    imageAlt:
      "Illustrative robotics and technology projects",

    description:
      "Practical challenges that bring together scientific exploration, design thinking, technology and original ideas.",

    activities: [
      "Robotics",
      "Science projects",
      "Design challenges",
      "Programming",
    ],

    href: "/innovation",
  },
];

export default function HouseCompetitions() {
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
      className="house-competitions section-padding"
      id="competitions"
    >
      <Container>
        <div data-reveal="up">
          <SectionHeading
            title="Compete with Spirit."
            accent="Achieve Together."
            description="Inter-house activities encourage students to discover their strengths, celebrate the achievements of others and develop a healthy approach to competition."
          />
        </div>

        <div className="house-competitions-grid">
          {competitions.map(
            (competition, index) => {
              const Icon =
                competition.icon;

              return (
                <article
                  key={competition.id}
                  className="house-competition-card"
                  data-reveal="up"
                  data-reveal-delay={
                    (index % 2) * 0.1
                  }
                >
                  <ImageReveal
                    src={competition.image}
                    alt={competition.imageAlt}
                    className="house-competition-image"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  <div className="house-competition-content">
                    <Icon
                      size={32}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />

                    <h3>
                      {competition.title}
                    </h3>

                    <p>
                      {
                        competition.description
                      }
                    </p>

                    <div className="house-competition-activities">
                      {competition.activities.map(
                        (activity) => (
                          <span key={activity}>
                            {activity}
                          </span>
                        )
                      )}
                    </div>

                    <Link
                      href={competition.href}
                      className="editorial-link"
                    >
                      Discover More

                      <ArrowUpRight
                        size={17}
                      />
                    </Link>
                  </div>
                </article>
              );
            }
          )}
        </div>
      </Container>
    </section>
  );
}