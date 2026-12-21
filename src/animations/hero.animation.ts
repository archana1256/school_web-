import { gsap } from "@/lib/gsap";

export function createHeroAnimation(
  container: HTMLElement
) {
  const background = container.querySelector(
    "[data-hero-background]"
  );

  const heading = container.querySelector(
    "[data-hero-heading]"
  );

  const description = container.querySelector(
    "[data-hero-description]"
  );

  const actions = container.querySelector(
    "[data-hero-actions]"
  );

  const divider = container.querySelector(
    "[data-hero-divider]"
  );

  const timeline = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  if (background) {
    timeline.fromTo(
      background,
      {
        scale: 1.045,
      },
      {
        scale: 1,
        duration: 2.2,
        ease: "power2.out",
      },
      0
    );
  }

  if (divider) {
    timeline.fromTo(
      divider,
      {
        scaleX: 0,
        transformOrigin: "left center",
      },
      {
        scaleX: 1,
        duration: 0.65,
      },
      0.1
    );
  }

  if (heading) {
    timeline.fromTo(
      heading,
      {
        y: 25,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
      },
      0.2
    );
  }

  if (description) {
    timeline.fromTo(
      description,
      {
        y: 16,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
      },
      0.55
    );
  }

  if (actions) {
    timeline.fromTo(
      actions,
      {
        y: 12,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
      },
      0.75
    );
  }

  return timeline;
}