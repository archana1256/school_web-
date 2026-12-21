import Link from "next/link";

import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({
  items,
}: BreadcrumbProps) {
  const breadcrumbs = [
    {
      label: "Home",
      href: "/",
    },
    ...items,
  ];

  return (
    <nav
      className="page-breadcrumb"
      aria-label="Breadcrumb"
    >
      <ol>
        {breadcrumbs.map((item, index) => {
          const isLast =
            index === breadcrumbs.length - 1;

          return (
            <li key={`${item.label}-${index}`}>
              {index > 0 && (
                <ChevronRight
                  size={13}
                  aria-hidden="true"
                />
              )}

              {isLast || !item.href ? (
                <span
                  aria-current={
                    isLast ? "page" : undefined
                  }
                >
                  {item.label}
                </span>
              ) : (
                <Link href={item.href}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}