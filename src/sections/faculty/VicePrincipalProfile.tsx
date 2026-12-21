import Container from "@/components/ui/Container";
import ImageReveal from "@/components/ui/ImageReveal";

import { faculty } from "@/data/faculty";

import {
  BookOpen,
  Users,
  GraduationCap,
} from "lucide-react";

const responsibilities = [
  {
    title: "Academic Development",
    icon: BookOpen,
    description:
      "Supporting curriculum planning and meaningful academic experiences.",
  },
  {
    title: "Faculty Collaboration",
    icon: Users,
    description:
      "Encouraging collaboration and continuous development among educators.",
  },
  {
    title: "Student Development",
    icon: GraduationCap,
    description:
      "Promoting an inclusive environment that supports individual student growth.",
  },
];

export default function VicePrincipalProfile() {
  const vicePrincipal = faculty.find(
    (member) =>
      member.id === "vice-principal"
  );

  if (!vicePrincipal) {
    return null;
  }

  return (
    <section
      className="vice-principal-section section-padding"
      id="vice-principal"
    >
      <Container>
        <div className="vice-principal-layout">
          <div className="vice-principal-content">
            <div className="gold-divider" />

            <h2>
              Supporting Excellence.

              <span>
                Inspiring Progress.
              </span>
            </h2>

            <p className="vice-principal-description">
              {vicePrincipal.description}
            </p>

            <p className="vice-principal-description">
              Academic leadership plays an
              important role in creating a
              consistent and supportive learning
              environment. Through collaboration
              with teachers, students and families,
              our approach places meaningful
              education at the centre of school life.
            </p>

            <div className="vice-principal-responsibilities">
              {responsibilities.map(
                (responsibility) => {
                  const Icon =
                    responsibility.icon;

                  return (
                    <article
                      key={responsibility.title}
                      className="vice-principal-responsibility"
                    >
                      <Icon
                        size={28}
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />

                      <div>
                        <h3>
                          {responsibility.title}
                        </h3>

                        <p>
                          {
                            responsibility.description
                          }
                        </p>
                      </div>
                    </article>
                  );
                }
              )}
            </div>
          </div>

          <div className="vice-principal-visual">
            <ImageReveal
              src={vicePrincipal.image}
              alt={`Illustrative portrait of ${vicePrincipal.designation}`}
              className="vice-principal-image"
              imageClassName="vice-principal-portrait"
              sizes="(max-width: 900px) 100vw, 45vw"
            />

            <div
              className="vice-principal-border"
              aria-hidden="true"
            />

            <div className="vice-principal-caption">
              <h3>{vicePrincipal.name}</h3>

              <p>
                {vicePrincipal.designation}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}