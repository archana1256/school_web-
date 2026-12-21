"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import {
  navigation,
  admissionLink,
} from "@/data/navigation";

interface MobileMenuProps {
  onClose: () => void;
}

export default function MobileMenu({
  onClose,
}: MobileMenuProps) {
  const [expanded, setExpanded] =
    useState<string | null>(null);

  return (
    <nav
      id="mobile-navigation"
      className="mobile-navigation"
      aria-label="Mobile navigation"
    >
      <div className="mobile-navigation-inner">
        {navigation.map((item) => {
          const isExpanded =
            expanded === item.label;

          return (
            <div
              key={item.href}
              className="mobile-nav-item"
            >
              <div className="mobile-nav-row">
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="mobile-nav-link"
                >
                  {item.label}
                </Link>

                {item.children && (
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} submenu`}
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpanded(
                        isExpanded
                          ? null
                          : item.label
                      )
                    }
                    className="mobile-dropdown-toggle"
                  >
                    <ChevronDown
                      size={20}
                      strokeWidth={1.5}
                      className={
                        isExpanded
                          ? "rotate-180"
                          : ""
                      }
                    />
                  </button>
                )}
              </div>

              {item.children && isExpanded && (
                <div className="mobile-submenu">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={onClose}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <Link
          href={admissionLink.href}
          onClick={onClose}
          className="button-primary mt-8 w-full"
        >
          {admissionLink.label}

          <ArrowUpRight
            size={17}
            strokeWidth={1.7}
          />
        </Link>
      </div>
    </nav>
  );
}