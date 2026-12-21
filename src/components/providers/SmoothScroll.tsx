"use client";

import { useEffect } from "react";

import type { ReactNode } from "react";

import Lenis from "lenis";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({
  children,
}: SmoothScrollProps) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = window.matchMedia(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)"
    );

    let lenis: Lenis | null = null;

    function updateScrollTrigger() {
      ScrollTrigger.update();
    }

    function updateLenis(time: number) {
      lenis?.raf(time * 1000);
    }

    function destroyLenis() {
      if (!lenis) return;

      gsap.ticker.remove(updateLenis);

      lenis.off(
        "scroll",
        updateScrollTrigger
      );

      lenis.destroy();

      lenis = null;
    }

    function initializeLenis() {
      destroyLenis();

      if (!media.matches) return;

      lenis = new Lenis({
        duration: 1.05,

        smoothWheel: true,

        syncTouch: false,

        wheelMultiplier: 0.9,

        touchMultiplier: 1,

        autoRaf: false,

        anchors: true,

        prevent: (node) =>
          node.hasAttribute(
            "data-lenis-prevent"
          ),
      });

      lenis.on(
        "scroll",
        updateScrollTrigger
      );

      gsap.ticker.add(updateLenis);

      ScrollTrigger.refresh();
    }

    initializeLenis();

    media.addEventListener(
      "change",
      initializeLenis
    );

    return () => {
      media.removeEventListener(
        "change",
        initializeLenis
      );

      destroyLenis();
    };
  }, []);

  return <>{children}</>;
}