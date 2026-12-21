import Link from "next/link";

import {
  Landmark,
  FlaskConical,
  Monitor,
  GraduationCap,
  BookOpen,
} from "lucide-react";

const features = [
  {
    title: "World-Class Campus",
    icon: Landmark,
    href: "/campus",
  },

  {
    title: "Advanced Labs",
    icon: FlaskConical,
    href: "/innovation",
  },

  {
    title: "Smart Classrooms",
    icon: Monitor,
    href: "/innovation/smart-classrooms",
  },

  {
    title: "Expert Faculty",
    icon: GraduationCap,
    href: "/faculty",
  },

  {
    title: "Holistic Development",
    icon: BookOpen,
    href: "/student-life",
  },
];

export default function FeatureStrip() {
  return (
    <section
      className="feature-strip"
      aria-label="School highlights"
    >
      <div className="site-container feature-strip-grid">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <Link
              key={feature.title}
              href={feature.href}
              className="feature-strip-item"
            >
              <Icon
                size={31}
                strokeWidth={1.35}
                className="feature-strip-icon"
                aria-hidden="true"
              />

              <span className="feature-strip-title">
                {feature.title}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}