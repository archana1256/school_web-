import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function createLabsAnimations(
  container: HTMLElement
) {
  gsap.registerPlugin(ScrollTrigger);

  const context = gsap.context(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const laboratoryCards =
          container.querySelectorAll<HTMLElement>(
            "[data-lab-card]"
          );

        const laboratoryImages =
          container.querySelectorAll<HTMLElement>(
            "[data-lab-image]"
          );

        const laboratoryContent =
          container.querySelectorAll<HTMLElement>(
            "[data-lab-content]"
          );

        const decorativeLines =
          container.querySelectorAll<HTMLElement>(
            "[data-lab-line]"
          );

        // Laboratory cards

        if (laboratoryCards.length > 0) {
          ScrollTrigger.batch(laboratoryCards, {
            start: "top 90%",

            once: true,

            onEnter: (batch) => {
              gsap.fromTo(
                batch,
                {
                  opacity: 0,
                  y: 40,
                },
                {
                  opacity: 1,
                  y: 0,

                  duration: 0.85,

                  stagger: 0.14,

                  ease: "power3.out",

                  clearProps: "transform,opacity",
                }
              );
            },
          });
        }

        // Laboratory photographs

        laboratoryImages.forEach((image) => {
          gsap.fromTo(
            image,
            {
              clipPath: "inset(0 100% 0 0)",
            },
            {
              clipPath: "inset(0 0% 0 0)",

              duration: 1.15,

              ease: "power3.inOut",

              scrollTrigger: {
                trigger: image,

                start: "top 88%",

                once: true,
              },
            }
          );
        });

        // Laboratory text

        laboratoryContent.forEach((content) => {
          gsap.fromTo(
            content,
            {
              opacity: 0,
              y: 25,
            },
            {
              opacity: 1,
              y: 0,

              duration: 0.8,

              ease: "power2.out",

              scrollTrigger: {
                trigger: content,

                start: "top 90%",

                once: true,
              },

              clearProps: "transform,opacity",
            }
          );
        });

        // Decorative gold lines

        decorativeLines.forEach((line) => {
          gsap.fromTo(
            line,
            {
              scaleX: 0,

              transformOrigin: "left center",
            },
            {
              scaleX: 1,

              duration: 1,

              ease: "power2.inOut",

              scrollTrigger: {
                trigger: line,

                start: "top 92%",

                once: true,
              },
            }
          );
        });
      }
    );

    return () => media.revert();
  }, container);

  return () => context.revert();
}