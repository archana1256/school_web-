import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function createCampusAnimations(
  container: HTMLElement
) {
  gsap.registerPlugin(ScrollTrigger);

  const context = gsap.context(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const images =
          container.querySelectorAll<HTMLElement>(
            "[data-campus-image]"
          );

        const content =
          container.querySelectorAll<HTMLElement>(
            "[data-campus-content]"
          );

        const cards =
          container.querySelectorAll<HTMLElement>(
            "[data-campus-card]"
          );

        // Architectural photograph reveals

        images.forEach((image) => {
          gsap.fromTo(
            image,
            {
              clipPath: "inset(0 0 100% 0)",
            },
            {
              clipPath: "inset(0 0 0% 0)",

              duration: 1.3,

              ease: "power3.inOut",

              scrollTrigger: {
                trigger: image,

                start: "top 88%",

                once: true,
              },
            }
          );
        });

        // Editorial text reveals

        content.forEach((element) => {
          gsap.fromTo(
            element,
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,

              duration: 0.9,

              ease: "power3.out",

              scrollTrigger: {
                trigger: element,

                start: "top 90%",

                once: true,
              },

              clearProps: "transform,opacity",
            }
          );
        });

        // Facility card reveals

        if (cards.length > 0) {
          ScrollTrigger.batch(cards, {
            start: "top 92%",

            once: true,

            onEnter: (batch) => {
              gsap.fromTo(
                batch,
                {
                  opacity: 0,
                  y: 30,
                },
                {
                  opacity: 1,
                  y: 0,

                  duration: 0.8,

                  stagger: 0.12,

                  ease: "power3.out",

                  clearProps: "transform,opacity",
                }
              );
            },
          });
        }
      }
    );

    return () => media.revert();
  }, container);

  return () => context.revert();
}