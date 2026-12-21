"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

import type { NavigationItem } from "@/types/navigation";

interface DropdownMenuProps {
  item: NavigationItem;
  active?: boolean;
}

export default function DropdownMenu({
  item,
  active = false,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="nav-dropdown"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
        }
      }}
    >
      <div className="nav-dropdown-trigger">
        <Link
          href={item.href}
          className={`nav-link ${
            active ? "nav-link-active" : ""
          }`}
          onClick={() => setOpen(false)}
        >
          {item.label}
        </Link>

        <button
          type="button"
          aria-label={`Toggle ${item.label} submenu`}
          aria-expanded={open}
          className="nav-dropdown-toggle"
          onClick={() => setOpen((previous) => !previous)}
        >
          <ChevronDown
            size={13}
            strokeWidth={1.7}
            className={open ? "rotate-180" : ""}
          />
        </button>
      </div>

      {open && (
        <div className="nav-dropdown-panel">
          <div className="nav-dropdown-inner">
            {item.children?.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className="nav-dropdown-link"
                onClick={() => setOpen(false)}
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}