import {
    BookOpen,
    GraduationCap,
    Users,
    Compass,
  } from "lucide-react";
  
  import Container from "@/components/ui/Container";
  import SchoolCrest from "@/components/branding/SchoolCrest";
  import AdmissionForm from "@/components/forms/AdmissionForm";
  
  const highlights = [
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      description:
        "A thoughtful approach to meaningful learning.",
    },
    {
      icon: BookOpen,
      title: "Individual Development",
      description:
        "Encouraging every student to discover their potential.",
    },
    {
      icon: Users,
      title: "A Supportive Community",
      description:
        "A welcoming environment built on shared values.",
    },
    {
      icon: Compass,
      title: "Future-ready Education",
      description:
        "Preparing students for an evolving world.",
    },
  ];
  
  export default function AdmissionEnquiry() {
    return (
      <section
        id="application"
        className="rw-application-section section-padding"
      >
        <Container>
          <div className="rw-application-heading">
            <div className="gold-divider" />
  
            <h2>
              Begin Your
              <span> Ravenwood Journey.</span>
            </h2>
  
            <p>
              Take the first step towards an education
              that celebrates knowledge, character and
              discovery.
            </p>
          </div>
  
          <div className="rw-application-layout">
            <aside className="rw-application-sidebar">
              <SchoolCrest className="rw-application-crest" />
  
              <h3>
                Your future
                <span>begins here.</span>
              </h3>
  
              <p>
                Discover an educational community where
                curiosity is encouraged, individuality is
                celebrated and ambition finds direction.
              </p>
  
              <div className="rw-application-highlights">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rw-application-highlight"
                  >
                    <item.icon
                      size={25}
                      strokeWidth={1.3}
                    />
  
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
  
              <div className="rw-application-motto">
                Knowledge. Character. Discovery.
              </div>
            </aside>
  
            <div className="rw-application-panel">
              <h3>Admission Application</h3>
  
              <p className="rw-form-intro">
                Please complete the following information
                to begin your admission enquiry.
                Fields marked * are required.
              </p>
  
              <AdmissionForm />
            </div>
          </div>
        </Container>
      </section>
    );
  }