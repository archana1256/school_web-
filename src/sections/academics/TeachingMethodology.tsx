import {
    BookOpen,
    Lightbulb,
    Users,
    Microscope,
    Monitor,
    Compass,
  } from "lucide-react";
  
  import Container from "@/components/ui/Container";
  import SectionHeading from "@/components/ui/SectionHeading";
  
  const methodologies = [
    {
      icon: BookOpen,
      title: "Conceptual Understanding",
      description:
        "Moving beyond memorisation to develop a meaningful understanding of concepts and their real-world applications.",
    },
    {
      icon: Lightbulb,
      title: "Inquiry-Based Learning",
      description:
        "Encouraging students to ask questions, investigate possibilities and discover knowledge independently.",
    },
    {
      icon: Users,
      title: "Collaborative Learning",
      description:
        "Developing communication, teamwork and leadership through group discussions and shared projects.",
    },
    {
      icon: Microscope,
      title: "Experiential Education",
      description:
        "Connecting classroom knowledge with practical experiments, research, field experiences and creative activities.",
    },
    {
      icon: Monitor,
      title: "Technology Integration",
      description:
        "Using digital tools and interactive learning environments to enrich understanding and develop modern skills.",
    },
    {
      icon: Compass,
      title: "Individual Development",
      description:
        "Recognising different learning styles, interests and abilities while encouraging every student to reach their potential.",
    },
  ];
  
  export default function TeachingMethodology() {
    return (
      <section
        id="teaching-methodology"
        className="rw-methodology-section section-padding"
      >
        <Container>
          <SectionHeading
            title="Beyond Traditional"
            accent="Classrooms."
            description="Our approach to education combines strong academic foundations with curiosity, creativity and meaningful learning experiences."
            align="center"
          />
  
          <div className="rw-methodology-grid">
            {methodologies.map((method) => (
              <article
                key={method.title}
                className="rw-methodology-item"
              >
                <div className="rw-methodology-icon">
                  <method.icon
                    size={35}
                    strokeWidth={1.25}
                  />
                </div>
  
                <h3>{method.title}</h3>
  
                <p>{method.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    );
  }