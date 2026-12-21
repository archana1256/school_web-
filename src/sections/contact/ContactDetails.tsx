import {
    MapPin,
    Phone,
    Mail,
    Clock3,
    ArrowUpRight,
  } from "lucide-react";
  
  import Link from "next/link";
  
  import Container from "@/components/ui/Container";
  
  import { contactDetails } from "@/data/contact";
  
  export default function ContactDetails() {
    return (
      <section className="contact-details-section section-padding">
        <Container>
          <div className="contact-details-heading">
            <div className="gold-divider" />
  
            <h2>
              We are here
              <span> to help.</span>
            </h2>
  
            <p>
              Connect with our team to learn more about life,
              learning and opportunities at Ravenwood.
            </p>
          </div>
  
          <div className="contact-information-grid">
            {/* Campus Address */}
  
            <article className="contact-information-card">
              <MapPin size={30} strokeWidth={1.3} />
  
              <h3>Visit Our Campus</h3>
  
              <p>{contactDetails.schoolName}</p>
  
              <p>{contactDetails.address}</p>
  
              <Link
                href="/admissions#campus-visit"
                className="contact-information-link"
              >
                Schedule a Visit
                <ArrowUpRight size={15} />
              </Link>
            </article>
  
            {/* Telephone */}
  
            <article className="contact-information-card">
              <Phone size={30} strokeWidth={1.3} />
  
              <h3>Speak With Us</h3>
  
              <p>
                Our administration team is available during
                school office hours.
              </p>
  
              {contactDetails.phone ? (
                <a
                  href={`tel:${contactDetails.phone}`}
                  className="contact-information-link"
                >
                  {contactDetails.phone}
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <span className="contact-placeholder">
                  Telephone details coming soon
                </span>
              )}
            </article>
  
            {/* Email */}
  
            <article className="contact-information-card">
              <Mail size={30} strokeWidth={1.3} />
  
              <h3>Write to Us</h3>
  
              <p>
                For general information, admissions and
                academic enquiries.
              </p>
  
              {contactDetails.email ? (
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="contact-information-link"
                >
                  {contactDetails.email}
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <a
                  href="#contact-enquiry"
                  className="contact-information-link"
                >
                  Make an Enquiry
                  <ArrowUpRight size={15} />
                </a>
              )}
            </article>
  
            {/* Office Hours */}
  
            <article className="contact-information-card">
              <Clock3 size={30} strokeWidth={1.3} />
  
              <h3>Office Hours</h3>
  
              <div className="contact-office-hours">
                {contactDetails.officeHours.map((item) => (
                  <div
                    key={item.days}
                    className="contact-office-hour"
                  >
                    <span>{item.days}</span>
                    <span>{item.hours}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </Container>
      </section>
    );
  }