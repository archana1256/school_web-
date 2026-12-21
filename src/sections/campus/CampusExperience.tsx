import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { images } from "@/data/images";

const campusImages = [
  {
    id: "learning-spaces",
    image: images.campus.learningSpaces,
    alt: "Contemporary collaborative learning environment",
    title: "Spaces for Collaboration",
  },
  {
    id: "gardens",
    image: images.campus.gardens,
    alt: "Landscaped gardens and outdoor spaces",
    title: "Room to Explore",
  },
  {
    id: "classrooms",
    image: images.campus.classrooms,
    alt: "Students learning in a classroom",
    title: "Learning Together",
  },
];

export default function CampusExperience() {
  return (
    <section className="campus-experience section-padding">
      <Container>
        <div className="campus-experience-heading">
          <SectionHeading
            title="Experience"
            accent="Campus Life."
            description="Discover the environments that bring learning, friendships, creativity and everyday school experiences together."
          />

          <Link
            href="/gallery"
            className="button-outline"
          >
            View Full Gallery

            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="campus-experience-grid">
          {campusImages.map((item, index) => (
            <figure
              key={item.id}
              className={`
                campus-experience-photo
                campus-experience-photo-${index + 1}
              `}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="campus-experience-photo-image"
              />

              <div
                className="campus-experience-photo-overlay"
                aria-hidden="true"
              />

              <figcaption>
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="campus-visit-panel">
          <div className="campus-visit-content">
            <CalendarDays
              size={38}
              strokeWidth={1.3}
              aria-hidden="true"
            />

            <h2>
              Come and Discover

              <span>Ravenwood.</span>
            </h2>

            <p>
              Explore our learning environments,
              discover the campus and learn more
              about the educational experience
              available to your child.
            </p>
          </div>

          <div className="campus-visit-actions">
            <Link
              href="/admissions#campus-visit"
              className="button-primary"
            >
              Schedule a Campus Visit

              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/contact"
              className="button-outline"
            >
              Contact Admissions

              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}