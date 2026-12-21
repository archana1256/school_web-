"use client";

import {
  useMemo,
  useRef,
  useState,
} from "react";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import FacultyCard from "@/components/cards/FacultyCard";

import { faculty } from "@/data/faculty";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

import {
  useReducedMotion,
} from "@/hooks/useReducedMotion";

const ALL_DEPARTMENTS =
  "All Departments";

export default function FacultyGrid() {
  const [activeDepartment, setActiveDepartment] =
    useState(ALL_DEPARTMENTS);

  const sectionRef =
    useRef<HTMLElement>(null);

  const gridRef =
    useRef<HTMLDivElement>(null);

  const reducedMotion =
    useReducedMotion();

  const departments = useMemo(
    () => [
      ALL_DEPARTMENTS,

      ...Array.from(
        new Set(
          faculty.map(
            (member) => member.department
          )
        )
      ),
    ],
    []
  );

  const filteredFaculty = useMemo(
    () => {
      if (
        activeDepartment === ALL_DEPARTMENTS
      ) {
        return faculty;
      }

      return faculty.filter(
        (member) =>
          member.department ===
          activeDepartment
      );
    },
    [activeDepartment]
  );

  useGSAP(
    () => {
      if (
        !gridRef.current ||
        reducedMotion
      ) {
        return;
      }

      const cards =
        gridRef.current.querySelectorAll(
          ".faculty-directory-item"
        );

      gsap.fromTo(
        cards,
        {
          opacity: 0,
          y: 15,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.07,
          ease: "power2.out",
        }
      );
    },
    {
      scope: sectionRef,
      dependencies: [
        activeDepartment,
        reducedMotion,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      ref={sectionRef}
      className="faculty-directory section-padding"
      id="faculty-directory"
    >
      <Container>
        <SectionHeading
          title="Meet Our"
          accent="Educators."
          align="center"
          description="A community of educators committed to meaningful teaching, academic development and the individual growth of every student."
        />

        {/* Department Filters */}

        <div
          className="faculty-department-filters"
          role="group"
          aria-label="Filter faculty by department"
        >
          {departments.map(
            (department) => (
              <button
                key={department}
                type="button"
                className={`
                  faculty-department-button
                  ${
                    activeDepartment ===
                    department
                      ? "faculty-department-active"
                      : ""
                  }
                `}
                aria-pressed={
                  activeDepartment ===
                  department
                }
                aria-controls="faculty-directory-grid"
                onClick={() =>
                  setActiveDepartment(
                    department
                  )
                }
              >
                {department}
              </button>
            )
          )}
        </div>

        {/* Accessible Filter Announcement */}

        <p
          className="sr-only"
          role="status"
          aria-live="polite"
        >
          {filteredFaculty.length} faculty
          members displayed.
        </p>

        {/* Faculty Members */}

        <div
  ref={gridRef}
  id="faculty-directory-grid"
  className={`
    faculty-directory-grid
    ${
      filteredFaculty.length === 1
        ? "faculty-directory-single"
        : ""
    }
  `}
>
          {filteredFaculty.map(
            (member) => (
              <div
                key={member.id}
                className="faculty-directory-item"
              >
                <FacultyCard
                  member={member}
                />

                <div className="faculty-directory-description">
                  <p>
                    {member.description}
                  </p>
                </div>
              </div>
            )
          )}
        </div>

        {filteredFaculty.length === 0 && (
          <div className="faculty-empty-state">
            <h3>
              No faculty members found.
            </h3>

            <button
              type="button"
              className="button-outline"
              onClick={() =>
                setActiveDepartment(
                  ALL_DEPARTMENTS
                )
              }
            >
              View All Faculty
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}