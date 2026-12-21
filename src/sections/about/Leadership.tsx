import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Container from "@/components/ui/Container";
import ImageReveal from "@/components/ui/ImageReveal";
import SectionHeading from "@/components/ui/SectionHeading";

import { faculty } from "@/data/faculty";

const leadership = faculty.filter(
  (member) =>
    member.id === "principal" ||
    member.id === "vice-principal"
);

export default function Leadership() {
  return (
    <section className="about-leadership section-padding">
      <Container>
        <div className="about-leadership-heading">
          <SectionHeading
            title="Leadership"
            accent="with Purpose."
            description="Meet the people guiding our academic community and supporting a culture of meaningful learning."
          />

          <Link
            href="/faculty"
            className="button-outline"
          >
            Meet Our Faculty

            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="about-leadership-grid">
          {leadership.map((member) => (
            <article
              key={member.id}
              className="leadership-profile"
            >
              <ImageReveal
                src={member.image}
                alt={`Illustrative portrait for ${member.designation}`}
                className="leadership-profile-image"
                imageClassName="leadership-portrait"
                sizes="(max-width: 640px) 100vw, 300px"
              />

              <div className="leadership-profile-content">
                <div className="gold-divider" />

                <h3>{member.name}</h3>

                <span>{member.designation}</span>

                <p>{member.description}</p>

                <Link
                  href="/faculty"
                  className="editorial-link"
                >
                  Our Leadership

                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}