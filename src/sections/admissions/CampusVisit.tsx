import Image from "next/image";

import {
  MapPin,
  Users,
  BookOpen,
  Clock3,
} from "lucide-react";

import Container from "@/components/ui/Container";
import CampusVisitForm from "@/components/forms/CampusVisitForm";
import { images } from "@/data/images";

const experiences = [
  {
    icon: MapPin,
    title: "Explore Our Campus",
    description:
      "Discover our classrooms, laboratories and learning spaces.",
  },
  {
    icon: Users,
    title: "Meet Our Educators",
    description:
      "Learn more about our teaching philosophy and community.",
  },
  {
    icon: BookOpen,
    title: "Discover Our Programmes",
    description:
      "Explore academic pathways and student opportunities.",
  },
  {
    icon: Clock3,
    title: "Personalised Guidance",
    description:
      "Discuss your questions with our admissions team.",
  },
];

export default function CampusVisit() {
  return (
    <section
      id="campus-visit"
      className="rw-campus-visit-section section-padding"
    >
      <Container>
        <div className="rw-visit-heading">
          <div className="gold-divider" />

          <h2>
            Experience Ravenwood
            <span> in Person.</span>
          </h2>

          <p>
            There is no better way to understand our
            school than to experience its spaces,
            people and learning environment yourself.
          </p>
        </div>

        <div className="rw-visit-layout">
          <div className="rw-visit-information">
            <div className="rw-visit-image">
              <Image
                src={images.campus.building}
                alt="Illustrative Ravenwood school campus"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                className="rw-visit-photograph"
              />

              <div className="rw-visit-image-overlay" />

              <div className="rw-visit-image-content">
                <h3>
                  See Ravenwood
                  <span>for yourself.</span>
                </h3>
              </div>
            </div>

            <div className="rw-visit-experiences">
              {experiences.map((item) => (
                <article
                  key={item.title}
                  className="rw-visit-experience"
                >
                  <item.icon
                    size={26}
                    strokeWidth={1.3}
                  />

                  <div>
                    <h4>{item.title}</h4>

                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="rw-visit-form-panel">
            <h3>Arrange Your Visit</h3>

            <p className="rw-form-intro">
              Choose your preferred date and time.
              Our admissions team will assist you
              with the next steps.
            </p>

            <CampusVisitForm />
          </div>
        </div>
      </Container>
    </section>
  );
}