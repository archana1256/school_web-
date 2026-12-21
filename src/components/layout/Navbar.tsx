"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import SchoolLogo from "@/components/branding/SchoolLogo";

import {
  navigation,
  admissionLink,
} from "@/data/navigation";

import DropdownMenu from "./DropdownMenu";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  function isActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  }

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth >= 1280) {
        setMobileOpen(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleEscape
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );

      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, [mobileOpen]);

  return (
    <header className="site-navbar">
      <div className="navbar-container">
        {/* School Branding */}

        <SchoolLogo />

        {/* Desktop Navigation */}

        <nav
          className="desktop-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) =>
            item.children ? (
              <DropdownMenu
                key={item.href}
                item={item}
                active={isActive(item.href)}
              />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  isActive(item.href)
                    ? "page"
                    : undefined
                }
                className={`nav-link ${
                  isActive(item.href)
                    ? "nav-link-active"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Admissions Button */}

        <Link
          href={admissionLink.href}
          className="navbar-admission-button"
        >
          Apply Now

          <ArrowUpRight
            size={15}
            strokeWidth={1.8}
          />
        </Link>

        {/* Mobile Toggle */}

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={
            mobileOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() =>
            setMobileOpen((previous) => !previous)
          }
        >
          {mobileOpen ? (
            <X size={28} strokeWidth={1.5} />
          ) : (
            <Menu size={28} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <MobileMenu
          key={pathname}
          onClose={() => setMobileOpen(false)}
        />
      )}
    </header>
  );
}