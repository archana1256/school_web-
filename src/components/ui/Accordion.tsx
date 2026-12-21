"use client";

import {
  useId,
  useState,
} from "react";

import type { ReactNode } from "react";

import {
  Plus,
  Minus,
} from "lucide-react";

import { cn } from "@/lib/utils";

export interface AccordionItem {
  id?: string;
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: number | null;
  allowMultiple?: boolean;
  className?: string;
}

export default function Accordion({
  items,
  defaultOpen = 0,
  allowMultiple = false,
  className,
}: AccordionProps) {
  const accordionId = useId();

  const [openItems, setOpenItems] =
    useState<number[]>(() =>
      defaultOpen !== null &&
      defaultOpen >= 0 &&
      defaultOpen < items.length
        ? [defaultOpen]
        : []
    );

  function toggleItem(index: number) {
    setOpenItems((previous) => {
      const isOpen = previous.includes(index);

      if (isOpen) {
        return previous.filter(
          (item) => item !== index
        );
      }

      if (allowMultiple) {
        return [...previous, index];
      }

      return [index];
    });
  }

  return (
    <div
      className={cn(
        "rw-accordion",
        className
      )}
    >
      {items.map((item, index) => {
        const isOpen =
          openItems.includes(index);

        const buttonId =
          `${accordionId}-button-${index}`;

        const panelId =
          `${accordionId}-panel-${index}`;

        return (
          <article
            key={item.id ?? index}
            className={cn(
              "rw-accordion-item",
              isOpen && "rw-accordion-open"
            )}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="rw-accordion-trigger"
                onClick={() => toggleItem(index)}
              >
                <span>{item.title}</span>

                <span
                  className="rw-accordion-icon"
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus
                      size={20}
                      strokeWidth={1.5}
                    />
                  ) : (
                    <Plus
                      size={20}
                      strokeWidth={1.5}
                    />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className="rw-accordion-panel"
            >
              <div className="rw-accordion-inner">
                <div className="rw-accordion-content">
                  {item.content}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}