"use client";

import {
  Children,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import type {
  ReactNode,
  CSSProperties,
} from "react";

import useEmblaCarousel from "embla-carousel-react";

import Autoplay from "embla-carousel-autoplay";

import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface CarouselProps {
  children: ReactNode;
  className?: string;
  slideClassName?: string;
  slidesPerView?: 1 | 2 | 3 | 4;
  gap?: number;
  loop?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  showArrows?: boolean;
  showDots?: boolean;
  label?: string;
}

export default function Carousel({
  children,
  className,
  slideClassName,
  slidesPerView = 3,
  gap = 24,
  loop = false,
  autoplay = false,
  autoplayDelay = 4500,
  showArrows = true,
  showDots = true,
  label = "Content carousel",
}: CarouselProps) {
  const slides = Children.toArray(children);

  const [reduceMotion, setReduceMotion] =
    useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updatePreference() {
      setReduceMotion(mediaQuery.matches);
    }

    updatePreference();

    mediaQuery.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

  const plugins = useMemo(
    () =>
      autoplay && !reduceMotion
        ? [
            Autoplay({
              delay: autoplayDelay,
              stopOnInteraction: true,
              stopOnMouseEnter: true,
              stopOnFocusIn: true,
            }),
          ]
        : [],
    [
      autoplay,
      autoplayDelay,
      reduceMotion,
    ]
  );

  const [emblaRef, emblaApi] =
    useEmblaCarousel(
      {
        align: "start",
        loop,
        containScroll: "trimSnaps",
        slidesToScroll: 1,
        duration: reduceMotion ? 0 : 25,
      },
      plugins
    );

  const [selectedIndex, setSelectedIndex] =
    useState(0);

  const [scrollSnaps, setScrollSnaps] =
    useState<number[]>([]);

  const [canScrollPrev, setCanScrollPrev] =
    useState(false);

  const [canScrollNext, setCanScrollNext] =
    useState(false);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const updateCarousel = useCallback(() => {
    if (!emblaApi) return;

    setSelectedIndex(
      emblaApi.selectedScrollSnap()
    );

    setScrollSnaps(
      emblaApi.scrollSnapList()
    );

    setCanScrollPrev(
      emblaApi.canScrollPrev()
    );

    setCanScrollNext(
      emblaApi.canScrollNext()
    );

    setIsPlaying(
      emblaApi.plugins().autoplay?.isPlaying() ??
        false
    );
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    updateCarousel();

    emblaApi.on("select", updateCarousel);
    emblaApi.on("reInit", updateCarousel);
    emblaApi.on("autoplay:play", updateCarousel);
    emblaApi.on("autoplay:stop", updateCarousel);

    return () => {
      emblaApi.off("select", updateCarousel);
      emblaApi.off("reInit", updateCarousel);
      emblaApi.off(
        "autoplay:play",
        updateCarousel
      );
      emblaApi.off(
        "autoplay:stop",
        updateCarousel
      );
    };
  }, [emblaApi, updateCarousel]);

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  function toggleAutoplay() {
    const plugin =
      emblaApi?.plugins().autoplay;

    if (!plugin) return;

    if (plugin.isPlaying()) {
      plugin.stop();
    } else {
      plugin.play();
    }
  }

  const styles = {
    "--rw-carousel-gap": `${gap}px`,
    "--rw-carousel-slides": slidesPerView,
  } as CSSProperties;

  return (
    <section
      className={cn(
        "rw-carousel",
        className
      )}
      style={styles}
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        className="rw-carousel-viewport"
        ref={emblaRef}
      >
        <div className="rw-carousel-track">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={cn(
                "rw-carousel-slide",
                slideClassName
              )}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {(showArrows ||
        showDots ||
        (autoplay && !reduceMotion)) && (
        <div className="rw-carousel-controls">
          {showDots && (
            <div
              className="rw-carousel-dots"
              role="group"
              aria-label="Choose slide"
            >
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={
                    index === selectedIndex
                      ? "true"
                      : undefined
                  }
                  className={cn(
                    "rw-carousel-dot",
                    index === selectedIndex &&
                      "rw-carousel-dot-active"
                  )}
                  onClick={() => scrollTo(index)}
                />
              ))}
            </div>
          )}

          <div className="rw-carousel-actions">
            {autoplay && !reduceMotion && (
              <button
                type="button"
                className="rw-carousel-playback"
                onClick={toggleAutoplay}
              >
                {isPlaying
                  ? "Pause"
                  : "Play"}
              </button>
            )}

            {showArrows && (
              <>
                <button
                  type="button"
                  className="rw-carousel-arrow"
                  onClick={scrollPrev}
                  disabled={!canScrollPrev}
                  aria-label="Previous slide"
                >
                  <ArrowLeft
                    size={23}
                    strokeWidth={1.4}
                  />
                </button>

                <button
                  type="button"
                  className="rw-carousel-arrow"
                  onClick={scrollNext}
                  disabled={!canScrollNext}
                  aria-label="Next slide"
                >
                  <ArrowRight
                    size={23}
                    strokeWidth={1.4}
                  />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}