"use client";

import {
  useEffect,
  useRef,
} from "react";

import type { ReactNode } from "react";

import {
  createCampusAnimations,
} from "@/animations/campus.animation";

import {
  createLabsAnimations,
} from "@/animations/labs.animation";

import {
  createParallaxAnimations,
} from "@/animations/parallax.animation";

import {
  createTypographyAnimations,
} from "@/animations/typography.animation";

interface PageAnimationsProps {
  children: ReactNode;
  campus?: boolean;
  labs?: boolean;
  parallax?: boolean;
  typography?: boolean;
  className?: string;
}

export default function PageAnimations({
  children,
  campus = false,
  labs = false,
  parallax = false,
  typography = false,
  className,
}: PageAnimationsProps) {
  const containerRef =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const cleanups: Array<() => void> = [];

    if (campus) {
      cleanups.push(
        createCampusAnimations(container)
      );
    }

    if (labs) {
      cleanups.push(
        createLabsAnimations(container)
      );
    }

    if (parallax) {
      cleanups.push(
        createParallaxAnimations(container)
      );
    }

    if (typography) {
      cleanups.push(
        createTypographyAnimations(container)
      );
    }

    return () => {
      cleanups.reverse().forEach((cleanup) => {
        cleanup();
      });
    };
  }, [
    campus,
    labs,
    parallax,
    typography,
  ]);

  return (
    <div
      ref={containerRef}
      className={className}
    >
      {children}
    </div>
  );
}