import Image from "next/image";

import { Eye, Compass } from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { images } from "@/data/images";

const principles = [
  {
    title: "Our Vision",
    icon: Eye,
    image: images.about.vision,
    imageAlt: "Students learning in a classroom",
    description:
      "To nurture intellectually curious, compassionate and confident individuals who are prepared to contribute meaningfully to an evolving world.",
    supportingText:
      "We envision a learning community where academic excellence and personal development go hand in hand, empowering students to approach the future with knowledge, integrity and purpose.",
  },
  {
    title: "Our Mission",
    icon: Compass,
    image: images.about.mission,
    imageAlt: "Collaborative educational environment",
    description:
      "To provide a thoughtful, inclusive and stimulating educational environment that encourages every student to discover their potential.",
    supportingText:
      "Through meaningful teaching, practical exploration, creative expression and individual guidance, we aim to cultivate independent thinkers and responsible members of society.",
  },
];

export default function VisionMission() {
  return (
    <section className="about-vision-mission section-padding">
      <Container>
        <SectionHeading
          title="Guided by Purpose."
          accent="Driven by Possibility."
          align="center"
          description="The principles behind our approach to education and student development."
        />

        <div className="vision-mission-grid">
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.title}
                className="vision-mission-panel"
              >
                <div className="vision-mission-image">
                  <Image
                    src={principle.image}
                    alt={principle.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                <div className="vision-mission-content">
                  <Icon
                    size={35}
                    strokeWidth={1.3}
                    aria-hidden="true"
                  />

                  <h3>{principle.title}</h3>

                  <div className="gold-divider" />

                  <p className="vision-mission-lead">
                    {principle.description}
                  </p>

                  <p>
                    {principle.supportingText}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}