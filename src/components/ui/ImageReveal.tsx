"use client";

import { useRef } from "react";

import Image from "next/image";

import { cn } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  animate?: boolean;
}

export default function ImageReveal({
  src,
  alt,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  animate = true,
}: ImageRevealProps) {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const imageRef =
    useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (
        !containerRef.current ||
        !imageRef.current ||
        reducedMotion ||
        !animate
      ) {
        return;
      }

      gsap.fromTo(
        imageRef.current,
        {
          scale: 1.06,
        },
        {
          scale: 1,
          duration: 1.4,
          ease: "power2.out",

          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );
    },
    {
      scope: containerRef,
      dependencies: [reducedMotion, animate],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "reveal-image-frame",
        className
      )}
    >
      <div
        ref={imageRef}
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className={cn(
            "object-cover",
            imageClassName
          )}
        />
      </div>
    </div>
  );
}