import { z } from "zod";

/* =====================================================
   SHARED VALIDATION
===================================================== */

export const nameSchema = z
  .string()
  .trim()
  .min(2, "Please enter a valid name.")
  .max(80, "Name is too long.")
  .regex(
    /^[\p{L}\p{M} .'-]+$/u,
    "Please enter a valid name."
  );

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email address is required.")
  .max(254, "Email address is too long.")
  .email("Please enter a valid email address.");

export const phoneSchema = z
  .string()
  .trim()
  .min(1, "Phone number is required.")
  .max(30, "Phone number is too long.")
  .refine(
    (value) => {
      const digits = value.replace(
        /\D/g,
        ""
      );

      return (
        /^[+\d\s().-]+$/.test(value) &&
        digits.length >= 7 &&
        digits.length <= 15
      );
    },
    {
      message:
        "Please enter a valid phone number.",
    }
  );

export const consentSchema = z
  .boolean()
  .refine(
    (value) => value === true,
    {
      message:
        "Please provide your consent to continue.",
    }
  );

export const optionalTextSchema = z
  .string()
  .trim()
  .max(
    1500,
    "Please keep your response under 1500 characters."
  )
  .optional();


/* =====================================================
   DATE VALIDATION
===================================================== */

function parseLocalDate(
  value: string
): Date | null {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return null;
  }

  const [year, month, day] =
    value.split("-").map(Number);

  const date = new Date(0);

  date.setHours(0, 0, 0, 0);

  date.setFullYear(
    year,
    month - 1,
    day
  );

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

function getToday(): Date {
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  return today;
}

export const dateOfBirthSchema = z
  .string()
  .refine(
    (value) => {
      const date = parseLocalDate(value);

      return (
        date !== null &&
        date < getToday()
      );
    },
    {
      message:
        "Please enter a valid date of birth.",
    }
  );

export const visitDateSchema = z
  .string()
  .refine(
    (value) => {
      const date = parseLocalDate(value);

      return (
        date !== null &&
        date >= getToday()
      );
    },
    {
      message:
        "Please select today or a future date.",
    }
  )
  .refine(
    (value) => {
      const date = parseLocalDate(value);

      return (
        date !== null &&
        date.getDay() !== 0
      );
    },
    {
      message:
        "Campus visits are not scheduled on Sundays.",
    }
  );


/* =====================================================
   ADMISSION OPTIONS
===================================================== */

export const admissionGrades = [
  "Nursery",
  "Kindergarten",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
] as const;

export const campusVisitTimeSlots = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 01:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
] as const;


/* =====================================================
   ADMISSION APPLICATION SCHEMA
===================================================== */

export const admissionFormSchema = z.object({
  studentFirstName: nameSchema,

  studentLastName: nameSchema,

  dateOfBirth: dateOfBirthSchema,

  grade: z.enum(admissionGrades),

  parentName: nameSchema,

  email: emailSchema,

  phone: phoneSchema,

  city: z
    .string()
    .trim()
    .min(2, "Please enter your city.")
    .max(100, "City name is too long."),

  previousSchool: z
    .string()
    .trim()
    .max(200)
    .optional(),

  additionalInformation:
    optionalTextSchema,

  consent: consentSchema,
});


/* =====================================================
   CAMPUS VISIT SCHEMA
===================================================== */

export const campusVisitFormSchema = z
  .object({
    parentName: nameSchema,

    email: emailSchema,

    phone: phoneSchema,

    visitDate: visitDateSchema,

    visitTime: z.enum(
      campusVisitTimeSlots
    ),

    visitors: z.coerce
      .number()
      .int()
      .min(
        1,
        "At least one visitor is required."
      )
      .max(
        6,
        "A maximum of six visitors is allowed."
      ),

    specialRequirements:
      optionalTextSchema,

    consent: consentSchema,
  })
  .superRefine((data, context) => {
    const date = parseLocalDate(
      data.visitDate
    );

    const afternoonSlots = [
      "02:00 PM - 03:00 PM",
      "03:00 PM - 04:00 PM",
    ];

    if (
      date?.getDay() === 6 &&
      afternoonSlots.includes(
        data.visitTime
      )
    ) {
      context.addIssue({
        code: "custom",
        path: ["visitTime"],
        message:
          "Please select a morning time slot for Saturday.",
      });
    }
  });


/* =====================================================
   CONTACT ENQUIRY SCHEMA
===================================================== */

export const contactFormSchema = z.object({
  firstName: nameSchema,

  lastName: nameSchema,

  email: emailSchema,

  phone: z.union([
    z.literal(""),
    phoneSchema,
  ]).optional(),

  subject: z
    .string()
    .trim()
    .min(
      2,
      "Please select an enquiry subject."
    )
    .max(150),

  message: z
    .string()
    .trim()
    .min(
      10,
      "Please enter at least 10 characters."
    )
    .max(
      2000,
      "Please keep your message under 2000 characters."
    ),

  consent: consentSchema,
});


/* =====================================================
   INFERRED TYPES
===================================================== */

export type AdmissionFormValues =
  z.infer<typeof admissionFormSchema>;

export type CampusVisitFormValues =
  z.infer<typeof campusVisitFormSchema>;

export type ContactFormValues =
  z.infer<typeof contactFormSchema>;


/* =====================================================
   VALIDATION ERROR HELPER
===================================================== */

export function getValidationErrors(
  error: z.ZodError
): Record<string, string> {
  const errors: Record<string, string> = {};

  for (const issue of error.issues) {
    const field = issue.path.join(".");

    if (!errors[field]) {
      errors[field] = issue.message;
    }
  }

  return errors;
}