"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Plus,
  Minus,
  BookOpen,
  Calculator,
  FlaskConical,
  Globe2,
  Laptop,
  Palette,
  Activity,
} from "lucide-react";

import Container from "@/components/ui/Container";

import { images } from "@/data/images";

const curriculumAreas = [
  {
    icon: BookOpen,
    title: "Languages & Literature",
    description:
      "Developing confident communication, critical reading, creative writing and an appreciation of literature through meaningful language experiences.",
    subjects: [
      "English Language",
      "Literature",
      "Creative Writing",
      "Communication Skills",
    ],
  },
  {
    icon: Calculator,
    title: "Mathematics",
    description:
      "Building mathematical confidence through logical reasoning, analytical thinking and practical problem-solving.",
    subjects: [
      "Arithmetic",
      "Algebra",
      "Geometry",
      "Statistics",
      "Applied Mathematics",
    ],
  },
  {
    icon: FlaskConical,
    title: "Science & Research",
    description:
      "Exploring the natural world through scientific inquiry, experimentation, observation and research.",
    subjects: [
      "Physics",
      "Chemistry",
      "Biology",
      "Environmental Science",
      "Laboratory Research",
    ],
  },
  {
    icon: Globe2,
    title: "Humanities & Social Sciences",
    description:
      "Understanding societies, cultures, historical developments and the interconnected nature of our world.",
    subjects: [
      "History",
      "Geography",
      "Social Studies",
      "Economics",
      "Global Perspectives",
    ],
  },
  {
    icon: Laptop,
    title: "Technology & Innovation",
    description:
      "Preparing students for a rapidly evolving digital world through computational thinking, programming and creative technology.",
    subjects: [
      "Computer Science",
      "Programming",
      "Robotics",
      "Artificial Intelligence",
      "Digital Literacy",
    ],
  },
  {
    icon: Palette,
    title: "Creative & Performing Arts",
    description:
      "Encouraging imagination, artistic confidence and individual expression through diverse creative experiences.",
    subjects: [
      "Visual Arts",
      "Music",
      "Theatre",
      "Design",
      "Creative Expression",
    ],
  },
  {
    icon: Activity,
    title: "Physical Education & Wellbeing",
    description:
      "Supporting physical fitness, emotional wellbeing, resilience, teamwork and healthy lifestyle habits.",
    subjects: [
      "Physical Education",
      "Sports",
      "Fitness",
      "Team Building",
      "Personal Wellbeing",
    ],
  },
];

export default function Curriculum() {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(0);

  function toggleArea(index: number) {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  }

  return (
    <section
      id="curriculum"
      className="rw-curriculum-section section-padding"
    >
      <Container>
        <div className="rw-curriculum-layout">
          <div className="rw-curriculum-introduction">
            <div className="gold-divider" />

            <h2>
              A Curriculum
              <span>Without Boundaries.</span>
            </h2>

            <p>
              A balanced education brings together
              academic disciplines, creative exploration,
              practical skills and personal development.
              Our curriculum is designed to encourage
              students to make connections across
              different areas of knowledge.
            </p>

            <div className="rw-curriculum-image">
              <Image
                src={images.academics.curriculum}
                alt="Books and academic learning materials"
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
                className="rw-curriculum-photograph"
              />

              <div className="rw-curriculum-image-overlay" />

              <div className="rw-curriculum-image-caption">
                Knowledge opens
                <span>new possibilities.</span>
              </div>
            </div>
          </div>

          <div className="rw-curriculum-accordion">
            {curriculumAreas.map((area, index) => {
              const isOpen = activeIndex === index;

              return (
                <article
                  key={area.title}
                  className={`rw-curriculum-item ${
                    isOpen
                      ? "rw-curriculum-open"
                      : ""
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`curriculum-button-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`curriculum-panel-${index}`}
                      className="rw-curriculum-trigger"
                      onClick={() => toggleArea(index)}
                    >
                      <area.icon
                        size={25}
                        strokeWidth={1.4}
                        className="rw-curriculum-icon"
                      />

                      <span>{area.title}</span>

                      <span className="rw-curriculum-toggle">
                        {isOpen ? (
                          <Minus size={20} />
                        ) : (
                          <Plus size={20} />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={`curriculum-panel-${index}`}
                    role="region"
                    aria-labelledby={`curriculum-button-${index}`}
                    aria-hidden={!isOpen}
                    className="rw-curriculum-panel"
                  >
                    <div className="rw-curriculum-panel-inner">
                      <p>{area.description}</p>

                      <div className="rw-curriculum-subjects">
                        {area.subjects.map((subject) => (
                          <span key={subject}>
                            {subject}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            <p className="rw-curriculum-note">
              Subject availability and curriculum depth
              vary according to grade level and programme
              requirements.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}