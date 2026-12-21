import Image from "next/image";

import {
  ArrowUpRight,
  BookOpen,
  Sprout,
  GraduationCap,
  Compass,
} from "lucide-react";

import Link from "next/link";

import Container from "@/components/ui/Container";

import { images } from "@/data/images";

const eligibilityLevels = [
  {
    icon: Sprout,
    title: "Early Years",
    grades: "Nursery & Kindergarten",
    description:
      "An introduction to structured learning through exploration, creativity, communication and play.",
  },
  {
    icon: BookOpen,
    title: "Primary School",
    grades: "Grades I – V",
    description:
      "Admission considers age-appropriate readiness, previous learning experiences and individual development.",
  },
  {
    icon: Compass,
    title: "Middle School",
    grades: "Grades VI – VIII",
    description:
      "Previous academic records and personal interaction help determine the appropriate learning pathway.",
  },
  {
    icon: GraduationCap,
    title: "Senior School",
    grades: "Grades IX – XII",
    description:
      "Admission is subject to academic background, programme requirements and availability of suitable subject combinations.",
  },
];

export default function Eligibility() {
  return (
    <section
      id="eligibility"
      className="rw-eligibility-section section-padding"
    >
      <Container>
        <div className="rw-eligibility-layout">
          <div className="rw-eligibility-visual">
            <div className="rw-eligibility-image">
              <Image
                src={images.admissions.studentExperience}
                alt="Students participating in an educational activity"
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
                className="rw-eligibility-photograph"
              />

              <div className="rw-eligibility-overlay" />

              <div className="rw-eligibility-image-caption">
                <div className="gold-divider" />

                <h3>
                  Every learner.
                  <span>Every possibility.</span>
                </h3>
              </div>
            </div>

            <div className="rw-eligibility-image-note">
              Education that grows with every student.
            </div>
          </div>

          <div className="rw-eligibility-content">
            <div className="gold-divider" />

            <h2>
              A Place for Every
              <span>Stage of Learning.</span>
            </h2>

            <p className="rw-eligibility-intro">
              Ravenwood welcomes students at different
              stages of their educational journey.
              Our admissions approach considers academic
              readiness, individual development and the
              needs of each learner.
            </p>

            <div className="rw-eligibility-list">
              {eligibilityLevels.map((level) => (
                <article
                  key={level.title}
                  className="rw-eligibility-item"
                >
                  <div className="rw-eligibility-icon">
                    <level.icon
                      size={28}
                      strokeWidth={1.3}
                    />
                  </div>

                  <div className="rw-eligibility-item-content">
                    <h3>{level.title}</h3>

                    <span>{level.grades}</span>

                    <p>{level.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="rw-eligibility-note">
              Specific age requirements, assessment
              criteria and grade availability should be
              confirmed with the admissions office.
            </p>

            <Link
              href="#application"
              className="editorial-link rw-eligibility-link"
            >
              Explore Admission Opportunities

              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}