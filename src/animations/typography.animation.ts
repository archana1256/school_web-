import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface TypographyOptions {
  duration?: number;
  stagger?: number;
  start?: string;
}

export function createTypographyAnimations(
  container: HTMLElement,

  options: TypographyOptions = {}
) {
  gsap.registerPlugin(ScrollTrigger);

  const {
    duration = 1,
    stagger = 0.14,
    start = "top 88%",
  } = options;

  const context = gsap.context(() => {
    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const headings =
          container.querySelectorAll<HTMLElement>(
            "[data-typography]"
          );

        headings.forEach((heading) => {
          const lines =
            heading.querySelectorAll<HTMLElement>(
              "[data-text-line]"
            );

          const targets =
            lines.length > 0
              ? Array.from(lines)
              : [heading];

          gsap.fromTo(
            targets,
            {
              opacity: 0,

              yPercent: 35,
            },
            {
              opacity: 1,

              yPercent: 0,

              duration,

              stagger,

              ease: "power3.out",

              scrollTrigger: {
                trigger: heading,

                start,

                once: true,
              },

              clearProps: "transform,opacity",
            }
          );
        });

        const descriptions =
          container.querySelectorAll<HTMLElement>(
            "[data-text-description]"
          );

        descriptions.forEach((description) => {
          gsap.fromTo(
            description,
            {
              opacity: 0,

              y: 18,
            },
            {
              opacity: 1,

              y: 0,

              duration: 0.8,

              ease: "power2.out",

              scrollTrigger: {
                trigger: description,

                start: "top 92%",

                once: true,
              },

              clearProps: "transform,opacity",
            }
          );
        });
      }
    );

    return () => media.revert();
  }, container);

  return () => context.revert();
}