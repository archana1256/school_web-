import Link from "next/link";
import Image from "next/image";

import { ArrowUpRight } from "lucide-react";

import type { StudentActivity } from "@/types/activity";

interface ActivityCardProps {
  activity: StudentActivity;
  className?: string;
}

export default function ActivityCard({
  activity,
  className = "",
}: ActivityCardProps) {
  return (
    <Link
      href={activity.href}
      className={`activity-card ${className}`}
    >
      <Image
        src={activity.image}
        alt={activity.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="activity-card-image"
      />

      <div className="activity-card-overlay" />

      <div className="activity-card-content">
        <div>
          <h3>{activity.title}</h3>

          <p>{activity.description}</p>
        </div>

        <ArrowUpRight
          size={24}
          strokeWidth={1.4}
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}