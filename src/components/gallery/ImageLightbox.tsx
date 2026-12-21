"use client";

import {
  useEffect,
  useRef,
} from "react";

import Image from "next/image";

import {
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type {
  GalleryImage,
} from "@/types/gallery";

interface ImageLightboxProps {
  images: GalleryImage[];

  activeIndex: number;

  onClose: () => void;

  onPrevious: () => void;

  onNext: () => void;
}

export default function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onPrevious,
  onNext,
}: ImageLightboxProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const closeButtonRef =
    useRef<HTMLButtonElement>(null);

  const activeImage =
    images[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    const previousOverflow =
      document.body.style.overflow;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow =
      "hidden";

    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow =
        previousOverflow;

      if (dialog?.open) {
        dialog.close();
      }

      previousFocus?.focus({
        preventScroll: true,
      });
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrevious();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onPrevious, onNext]);

  if (!activeImage) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      className="gallery-lightbox"
      aria-labelledby="gallery-lightbox-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="gallery-lightbox-inner">
        <header className="gallery-lightbox-header">
          <span>
            Ravenwood — The Gallery
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            className="gallery-lightbox-close"
            onClick={onClose}
            aria-label="Close image viewer"
          >
            <X
              size={30}
              strokeWidth={1.4}
            />
          </button>
        </header>

        <div className="gallery-lightbox-stage">
          <button
            type="button"
            className="gallery-lightbox-arrow gallery-lightbox-previous"
            onClick={onPrevious}
            disabled={images.length < 2}
            aria-label="Previous photograph"
          >
            <ChevronLeft
              size={32}
              strokeWidth={1.3}
            />
          </button>

          <div
            className="gallery-lightbox-image"
            key={activeImage.id}
          >
            <Image
              src={activeImage.image}
              alt={activeImage.alt}
              fill
              sizes="90vw"
              loading="eager"
              className="object-contain"
            />
          </div>

          <button
            type="button"
            className="gallery-lightbox-arrow gallery-lightbox-next"
            onClick={onNext}
            disabled={images.length < 2}
            aria-label="Next photograph"
          >
            <ChevronRight
              size={32}
              strokeWidth={1.3}
            />
          </button>
        </div>

        <footer
          className="gallery-lightbox-caption"
          aria-live="polite"
        >
          <h2 id="gallery-lightbox-title">
            {activeImage.title}
          </h2>

          <p>
            {activeImage.description}
          </p>

          <span className="gallery-lightbox-position">
            {String(
              activeIndex + 1
            ).padStart(2, "0")}

            {" / "}

            {String(
              images.length
            ).padStart(2, "0")}
          </span>
        </footer>
      </div>
    </dialog>
  );
}