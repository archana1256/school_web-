import { gsap } from "@/lib/gsap";

export function createRevealAnimations(
  container: HTMLElement
) {
  const elements =
    container.querySelectorAll<HTMLElement>(
      "[data-reveal]"
    );

  elements.forEach((element) => {
    const direction =
      element.dataset.reveal || "up";

    const delay = Number(
      element.dataset.revealDelay || 0
    );

    const initial = {
      opacity: 0,
      x: 0,
      y: 0,
    };

    switch (direction) {
      case "left":
        initial.x = -35;
        break;

      case "right":
        initial.x = 35;
        break;

      case "fade":
        break;

      default:
        initial.y = 30;
    }

    gsap.fromTo(
      element,
      initial,
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.9,
        delay,
        ease: "power3.out",

        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true,
        },
      }
    );
  });
}