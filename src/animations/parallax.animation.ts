import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParallaxOptions {
  distance?: number;
  scrub?: number | boolean;
  desktopOnly?: boolean;
}

export function createParallaxAnimations(
  container: HTMLElement,

  options: ParallaxOptions = {}
) {
  gsap.registerPlugin(ScrollTrigger);

  const {
    distance = 8,
    scrub = 1.2,
    desktopOnly = true,
  } = options;

  const context = gsap.context(() => {
    const media = gsap.matchMedia();

    const query = desktopOnly
      ? "(min-width: 900px) and (prefers-reduced-motion: no-preference)"
      : "(prefers-reduced-motion: no-preference)";

    media.add(query, () => {
      const elements =
        container.querySelectorAll<HTMLElement>(
          "[data-parallax]"
        );

      elements.forEach((element) => {
        const customDistance = Number(
          element.dataset.parallaxDistance ??
            distance
        );

        const movement = Number.isFinite(
          customDistance
        )
          ? Math.min(
              Math.abs(customDistance),
              15
            )
          : 8;

        const trigger =
          element.closest<HTMLElement>(
            "[data-parallax-wrapper]"
          ) ??
          element.parentElement ??
          element;

        gsap.fromTo(
          element,
          {
            yPercent: -movement,

            scale: 1 + movement / 40,
          },
          {
            yPercent: movement,

            scale: 1 + movement / 40,

            ease: "none",

            scrollTrigger: {
              trigger,

              start: "top bottom",

              end: "bottom top",

              scrub,

              invalidateOnRefresh: true,
            },
          }
        );
      });
    });

    return () => media.revert();
  }, container);

  return () => context.revert();
}