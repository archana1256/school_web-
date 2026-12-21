import Link from "next/link";

import {
  MessageSquare,
  FileText,
  Users,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const admissionSteps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Initial Enquiry",
    description:
      "Connect with our admissions team to learn about Ravenwood, our academic programmes and the opportunities available for your child.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Submit Application",
    description:
      "Complete the admission application and provide the relevant student information and supporting documents.",
  },
  {
    number: "03",
    icon: Users,
    title: "Personal Interaction",
    description:
      "Meet our educators and admissions team for an interaction designed to understand the student's interests, abilities and learning needs.",
  },
  {
    number: "04",
    icon: GraduationCap,
    title: "Admission Decision",
    description:
      "Following the application review, our admissions team will communicate the decision and guide families through the next steps.",
  },
];

export default function AdmissionProcess() {
  return (
    <section
      id="admission-process"
      className="rw-process-section section-padding"
    >
      <Container>
        <SectionHeading
          title="Your Path to"
          accent="Ravenwood."
          description="A thoughtful and transparent admission journey designed to help every family make an informed decision."
          align="center"
        />

        <div className="rw-process-timeline">
          {admissionSteps.map((step) => (
            <article
              key={step.number}
              className="rw-process-step"
            >
              <div className="rw-process-marker">
                <step.icon
                  size={30}
                  strokeWidth={1.3}
                />
              </div>

              <div className="rw-process-step-content">
                <span className="rw-process-number">
                  Step {step.number}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="rw-process-actions">
          <Link
            href="#application"
            className="button-primary"
          >
            Begin Your Application

            <ArrowUpRight size={18} />
          </Link>

          <Link
            href="#campus-visit"
            className="button-outline"
          >
            Schedule a Campus Visit
          </Link>
        </div>
      </Container>
    </section>
  );
}