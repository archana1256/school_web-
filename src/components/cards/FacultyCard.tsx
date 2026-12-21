"use client";

import { useState } from "react";

import Image from "next/image";

import { UserRound } from "lucide-react";

import type {
  FacultyMember,
} from "@/types/faculty";

interface FacultyCardProps {
  member: FacultyMember;
}

function FacultyPortrait({
  member,
}: FacultyCardProps) {
  const [imageError, setImageError] =
    useState(false);

  return (
    <div className="faculty-card-image">
      {!imageError ? (
        <Image
          src={member.image}
          alt={`Illustrative portrait for ${member.designation}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          className="faculty-portrait"
          onError={() => setImageError(true)}
        />
      ) : (
        <div
          className="faculty-image-fallback"
          role="img"
          aria-label="Faculty portrait unavailable"
        >
          <UserRound
            size={100}
            strokeWidth={0.8}
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
}

export default function FacultyCard({
  member,
}: FacultyCardProps) {
  return (
    <article className="faculty-card">
      <FacultyPortrait
        key={`${member.id}-${member.image}`}
        member={member}
      />

      <div className="faculty-card-content">
        <h3>{member.name}</h3>

        <p className="faculty-designation">
          {member.designation}
        </p>

        <span className="faculty-department">
          {member.department}
        </span>
      </div>
    </article>
  );
}