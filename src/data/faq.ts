export type FAQCategory =
  | "admissions"
  | "academics"
  | "campus"
  | "student-life"
  | "general";

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
  featured: boolean;
}

export const faqCategories: {
  id: FAQCategory;
  label: string;
}[] = [
  {
    id: "admissions",
    label: "Admissions",
  },
  {
    id: "academics",
    label: "Academics",
  },
  {
    id: "campus",
    label: "Campus & Facilities",
  },
  {
    id: "student-life",
    label: "Student Life",
  },
  {
    id: "general",
    label: "General Information",
  },
];

export const faqs: FAQItem[] = [
  // ADMISSIONS

  {
    id: "admission-process",
    category: "admissions",
    question: "How do I apply for admission?",
    answer:
      "Parents and guardians can begin the admission process by completing the application form available on our Admissions page. The admissions team can then provide guidance regarding the next steps, required documents and availability.",
    featured: true,
  },

  {
    id: "admission-grades",
    category: "admissions",
    question: "Which grades are open for admission?",
    answer:
      "Ravenwood's academic programmes cover Early Years, Primary School, Middle School and Senior Secondary education. Admission availability depends on the academic session and individual grade capacity.",
    featured: true,
  },

  {
    id: "admission-documents",
    category: "admissions",
    question: "What documents are required for admission?",
    answer:
      "The admission process may require a birth certificate, previous academic records, student photographs, parent or guardian identification, proof of residence and a transfer certificate where applicable. Please confirm the final requirements with the admissions team.",
    featured: true,
  },

  {
    id: "admission-assessment",
    category: "admissions",
    question: "Is an entrance assessment required?",
    answer:
      "Depending on the student's grade level, the admission process may include an age-appropriate interaction or academic assessment to understand the student's learning requirements.",
    featured: false,
  },

  {
    id: "admission-fees",
    category: "admissions",
    question: "How can I obtain information about school fees?",
    answer:
      "Please contact the admissions team for the applicable fee structure, payment schedules and other financial information for your preferred academic programme.",
    featured: true,
  },

  {
    id: "admission-campus-visit",
    category: "admissions",
    question: "Can parents visit the school before applying?",
    answer:
      "Families can request a campus visit through our Admissions page to explore the learning environment, facilities and academic programmes. Visits are subject to availability and confirmation.",
    featured: true,
  },

  {
    id: "admission-transfer",
    category: "admissions",
    question: "Can students transfer from another school?",
    answer:
      "Transfer applications may be considered depending on grade availability, previous academic records and applicable admission requirements.",
    featured: false,
  },

  // ACADEMICS

  {
    id: "academic-programmes",
    category: "academics",
    question: "What academic programmes does Ravenwood offer?",
    answer:
      "Ravenwood's educational framework includes Early Years, Primary School, Middle School and Senior Secondary programmes, designed around the developmental needs of students at each stage.",
    featured: true,
  },

  {
    id: "academic-curriculum",
    category: "academics",
    question: "What subjects are included in the curriculum?",
    answer:
      "The curriculum encompasses languages, mathematics, sciences, humanities, technology, creative arts and physical education. Subject availability varies according to grade level.",
    featured: false,
  },

  {
    id: "academic-methodology",
    category: "academics",
    question: "What is Ravenwood's teaching methodology?",
    answer:
      "Our educational approach emphasises conceptual understanding, inquiry-based learning, collaboration, practical experimentation and individual development.",
    featured: true,
  },

  {
    id: "academic-technology",
    category: "academics",
    question: "How is technology integrated into learning?",
    answer:
      "The learning framework incorporates digital resources, interactive classrooms, computational thinking and practical technology experiences appropriate to each academic stage.",
    featured: false,
  },

  // CAMPUS

  {
    id: "campus-facilities",
    category: "campus",
    question: "What facilities are available on campus?",
    answer:
      "Explore our Campus page to discover the school's learning spaces, library, laboratories, auditorium, sports facilities and outdoor environments.",
    featured: true,
  },

  {
    id: "campus-laboratories",
    category: "campus",
    question: "Does Ravenwood provide specialised laboratories?",
    answer:
      "Our innovation-focused educational concept includes dedicated spaces for science, computing, robotics, artificial intelligence and creative exploration.",
    featured: false,
  },

  {
    id: "campus-safety",
    category: "campus",
    question: "How can I learn about campus safety arrangements?",
    answer:
      "Parents and guardians can contact the school administration for information regarding campus access, supervision, emergency procedures and student safety policies.",
    featured: false,
  },

  // STUDENT LIFE

  {
    id: "student-activities",
    category: "student-life",
    question: "What extracurricular activities are available?",
    answer:
      "Student life encompasses sports, performing arts, creative activities, clubs, leadership opportunities and collaborative school experiences.",
    featured: true,
  },

  {
    id: "student-houses",
    category: "student-life",
    question: "What is the Ravenwood House System?",
    answer:
      "The House System brings students together through four houses: Aurelius, Sylvan, Aether and Solstice. It encourages teamwork, leadership, personal responsibility and a sense of belonging.",
    featured: false,
  },

  {
    id: "student-sports",
    category: "student-life",
    question: "Are sports part of the educational experience?",
    answer:
      "Physical education and sporting activities form an important part of the school's holistic educational approach, supporting fitness, teamwork and personal development.",
    featured: false,
  },

  // GENERAL

  {
    id: "general-contact",
    category: "general",
    question: "How can I contact the school?",
    answer:
      "Visit the Contact page for available communication channels, general enquiries and admissions-related assistance.",
    featured: true,
  },

  {
    id: "general-transport",
    category: "general",
    question: "Does the school provide transportation?",
    answer:
      "Please contact the school administration to confirm transportation availability, routes, eligibility and applicable charges.",
    featured: false,
  },

  {
    id: "general-academic-calendar",
    category: "general",
    question: "Where can I find the academic calendar?",
    answer:
      "The school administration can provide information regarding academic session dates, holidays, examinations and important school events.",
    featured: false,
  },
];

export const featuredFAQs = faqs.filter(
  (faq) => faq.featured
);

export const admissionFAQs = faqs.filter(
  (faq) => faq.category === "admissions"
);

export function getFAQsByCategory(
  category: FAQCategory
): FAQItem[] {
  return faqs.filter(
    (faq) => faq.category === category
  );
}

export function getFAQById(
  id: string
): FAQItem | undefined {
  return faqs.find(
    (faq) => faq.id === id
  );
}

export function searchFAQs(
  query: string
): FAQItem[] {
  const normalizedQuery =
    query.trim().toLowerCase();

  if (!normalizedQuery) {
    return faqs;
  }

  return faqs.filter((faq) => {
    return (
      faq.question
        .toLowerCase()
        .includes(normalizedQuery) ||
      faq.answer
        .toLowerCase()
        .includes(normalizedQuery) ||
      faq.category
        .toLowerCase()
        .includes(normalizedQuery)
    );
  });
}