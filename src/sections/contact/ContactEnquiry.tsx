import Container from "@/components/ui/Container";

import ContactForm from "@/components/forms/ContactForm";

import ImageReveal from "@/components/ui/ImageReveal";

import { images } from "@/data/images";

export default function ContactEnquiry() {
  return (
    <section
      id="contact-enquiry"
      className="contact-enquiry-section section-padding"
    >
      <Container>
        <div className="contact-enquiry-layout">
          <div className="contact-enquiry-introduction">
            <div className="gold-divider" />

            <h2>
              Let&apos;s start
              <span>a conversation.</span>
            </h2>

            <p>
              Choosing a school is an important decision.
              Our team is here to answer your questions
              and help you discover what makes Ravenwood
              a distinctive place to learn and grow.
            </p>

            <ImageReveal
              src={images.contact.reception}
              alt="Welcoming reception and meeting area"
              className="contact-reception-image"
              sizes="(max-width: 900px) 100vw, 40vw"
            />

            <div className="contact-enquiry-note">
              Knowledge. Character. Discovery.
            </div>
          </div>

          <div className="contact-enquiry-form-panel">
            <h3>Send us a message</h3>

            <p>
              Complete the form below to make an enquiry.
            </p>

            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}