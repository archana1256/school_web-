import Link from "next/link";

import {
  FileText,
  FileCheck2,
  GraduationCap,
  Image as ImageIcon,
  IdCard,
  MapPin,
  ArrowUpRight,
  Check,
} from "lucide-react";

import Container from "@/components/ui/Container";

const documents = [
  {
    icon: FileText,
    title: "Birth Certificate",
    description:
      "A copy of the student's official birth certificate.",
  },
  {
    icon: GraduationCap,
    title: "Previous Academic Records",
    description:
      "Recent report cards or academic transcripts, where applicable.",
  },
  {
    icon: FileCheck2,
    title: "Transfer Certificate",
    description:
      "A transfer or school leaving certificate, if required.",
  },
  {
    icon: ImageIcon,
    title: "Student Photographs",
    description:
      "Recent passport-sized photographs of the student.",
  },
  {
    icon: IdCard,
    title: "Parent / Guardian Identification",
    description:
      "Appropriate identification of the parent or authorised guardian.",
  },
  {
    icon: MapPin,
    title: "Proof of Residence",
    description:
      "A valid document confirming the family's residential address, if required.",
  },
];

export default function RequiredDocuments() {
  return (
    <section
      id="required-documents"
      className="rw-documents-section section-padding"
    >
      <Container>
        <div className="rw-documents-layout">
          <div className="rw-documents-introduction">
            <div className="gold-divider" />

            <h2>
              Preparing for
              <span>Admission.</span>
            </h2>

            <p>
              Having the relevant documents ready can
              help make the admission process smoother
              and more efficient.
            </p>

            <div className="rw-documents-advisory">
              <FileCheck2
                size={42}
                strokeWidth={1.2}
              />

              <h3>Before You Apply</h3>

              <p>
                Review the suggested document checklist
                and contact our admissions team to
                confirm the requirements for your
                child's intended grade.
              </p>

              <Link
                href="/contact"
                className="rw-documents-contact"
              >
                Contact Admissions

                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="rw-documents-list">
            {documents.map((document) => (
              <article
                key={document.title}
                className="rw-document-item"
              >
                <div className="rw-document-icon">
                  <document.icon
                    size={28}
                    strokeWidth={1.3}
                  />
                </div>

                <div className="rw-document-content">
                  <h3>{document.title}</h3>

                  <p>{document.description}</p>
                </div>

                <Check
                  size={20}
                  strokeWidth={1.5}
                  className="rw-document-check"
                  aria-hidden="true"
                />
              </article>
            ))}

            <p className="rw-documents-note">
              This is an indicative checklist. Additional
              documents may be requested depending on
              the student's grade and circumstances.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}