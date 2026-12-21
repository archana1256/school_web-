import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  title,
  accent,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "section-heading-wrapper",
        align === "center" &&
          "section-heading-centered",
        className
      )}
    >
      <div className="section-heading-divider" />

      <h2 className="section-heading">
        {title}

        {accent && (
          <span className="heading-italic">
            {" "}
            {accent}
          </span>
        )}
      </h2>

      {description && (
        <p className="section-heading-description">
          {description}
        </p>
      )}
    </div>
  );
}