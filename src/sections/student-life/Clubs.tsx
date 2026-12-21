"use client";

import { useRef, useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ChevronRight,
  Check,
  Cpu,
  BookOpen,
  FlaskConical,
  Palette,
  Music,
  Leaf,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { images } from "@/data/images";

import { gsap, useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

const clubs = [
  {
    id: "robotics",
    name: "Robotics & Coding",
    title: "Robotics & Coding Club",
    icon: Cpu,
    image: images.labs.robotics,
    imageAlt:
      "Illustrative robotics equipment",
    description:
      "Explore the possibilities of technology through programming, automation, robotics and collaborative problem-solving.",
    activities: [
      "Programming fundamentals",
      "Robotics projects",
      "Technology exploration",
      "Collaborative problem-solving",
    ],
  },
  {
    id: "literary",
    name: "Literary Society",
    title: "Literary & Debate Society",
    icon: BookOpen,
    image: images.academics.curriculum,
    imageAlt:
      "Books and literary learning materials",
    description:
      "A space for students to explore literature, express independent perspectives and develop confidence in communication.",
    activities: [
      "Creative writing",
      "Debates",
      "Public speaking",
      "Literary discussions",
    ],
  },
  {
    id: "science",
    name: "Science Club",
    title: "Science & Discovery Club",
    icon: FlaskConical,
    image: images.labs.science,
    imageAlt:
      "Scientific laboratory equipment",
    description:
      "Encouraging scientific curiosity through practical experiments, thoughtful investigation and collaborative research.",
    activities: [
      "Science experiments",
      "Research projects",
      "Scientific exploration",
      "Practical demonstrations",
    ],
  },
  {
    id: "arts",
    name: "Art & Design",
    title: "Art & Design Society",
    icon: Palette,
    image: images.studentLife.arts,
    imageAlt:
      "Creative art and design materials",
    description:
      "Discover artistic interests and explore original ideas through visual expression, design and creative experimentation.",
    activities: [
      "Painting",
      "Illustration",
      "Creative design",
      "Collaborative artwork",
    ],
  },
  {
    id: "music",
    name: "Music Society",
    title: "Music & Performance Society",
    icon: Music,
    image: images.studentLife.music,
    imageAlt:
      "Musical instruments and performance equipment",
    description:
      "Explore musical interests, develop performance confidence and experience the joy of collaborative creativity.",
    activities: [
      "Instrumental exploration",
      "Vocal expression",
      "Group performances",
      "Musical appreciation",
    ],
  },
  {
    id: "environment",
    name: "Environment Club",
    title: "Environment & Sustainability Club",
    icon: Leaf,
    image: images.campus.gardens,
    imageAlt:
      "Landscaped gardens and natural environment",
    description:
      "Develop environmental awareness and explore responsible practices that contribute to a more sustainable community.",
    activities: [
      "Environmental awareness",
      "Gardening activities",
      "Conservation projects",
      "Sustainable practices",
    ],
  },
];

export default function Clubs() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const panelRef =
    useRef<HTMLDivElement>(null);

  const reducedMotion =
    useReducedMotion();

  const activeClub = clubs[activeIndex];

  useGSAP(
    () => {
      if (
        !panelRef.current ||
        reducedMotion
      ) {
        return;
      }

      gsap.fromTo(
        panelRef.current,
        {
          opacity: 0,
          y: 12,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
        }
      );
    },
    {
      scope: panelRef,
      dependencies: [
        activeIndex,
        reducedMotion,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      className="student-clubs section-padding"
      id="clubs"
    >
      <Container>
        <SectionHeading
          title="Discover Your Interests."
          accent="Find Your Community."
          description="Clubs and societies provide opportunities to explore new interests, collaborate with like-minded students and develop skills beyond the academic curriculum."
        />

        <div className="student-clubs-layout">
          <div
            className="student-clubs-navigation"
            role="group"
            aria-label="Select a student club"
          >
            {clubs.map((club, index) => {
              const Icon = club.icon;

              const isActive =
                activeIndex === index;

              return (
                <button
                  key={club.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="student-club-panel"
                  className={`
                    student-club-button
                    ${
                      isActive
                        ? "student-club-active"
                        : ""
                    }
                  `}
                  onClick={() =>
                    setActiveIndex(index)
                  }
                >
                  <Icon
                    size={23}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                  <span>{club.name}</span>

                  <ChevronRight
                    size={18}
                    aria-hidden="true"
                  />
                </button>
              );
            })}

            <Link
              href="/student-life/clubs"
              className="editorial-link student-clubs-link"
            >
              Explore All Clubs

              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div
            ref={panelRef}
            id="student-club-panel"
            className="student-club-panel"
          >
            <div className="student-club-image">
              <Image
                key={activeClub.image}
                src={activeClub.image}
                alt={activeClub.imageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 60vw"
                className="object-cover"
              />
            </div>

            <div className="student-club-content">
              <div className="gold-divider" />

              <h3>{activeClub.title}</h3>

              <p>
                {activeClub.description}
              </p>

              <div className="student-club-activities">
                {activeClub.activities.map(
                  (activity) => (
                    <div key={activity}>
                      <Check
                        size={17}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />

                      <span>{activity}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}