export type EntityDoctor = {
  name: string;
  qualifications: string;
  role: string;
  experience: string;
  department: string;
};

export type EntityDepartment = {
  name: string;
  summary: string;
};

export type EntityFaq = {
  q: string;
  a: string;
};

export type EntityLink = {
  label: string;
  href: string;
};

export type EntityPageData = {
  slug: string;
  name: string;
  tier: "flagship" | "supporting";
  enquiryCategory: string;
  eyebrow: string;
  headline: string;
  summary: string;
  stats: { value: string; label: string }[];
  overview: string[];
  whoFor: { title: string; text: string }[];
  departments: EntityDepartment[];
  facilities: string[];
  location: {
    centre: string;
    address: string;
    timings: string;
    notes?: string;
  };
  accreditation: string[];
  faqs: EntityFaq[];
  doctors?: EntityDoctor[];
  /** Extra sections for SAFE microsite-style depth */
  deepSections?: {
    id: string;
    title: string;
    body: string;
    bullets?: string[];
  }[];
  crossLinks: EntityLink[];
  cta: {
    title: string;
    body: string;
    label: string;
  };
};
