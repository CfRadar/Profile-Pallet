export type YearKey = "1st" | "2nd" | "3rd";

export type PersonaKey =
  | "tech_newbie"
  | "normal_college_student"
  | "new_to_professional_life"
  | "veteran_tech_expert";

export type FactorKey =
  | "profile_picture"
  | "banner_image"
  | "headline_about_and_posts"
  | "featured_section"
  | "education_section"
  | "experience_and_projects"
  | "linkedin_activeness"
  | "skills_section";

export interface FactorScore {
  tech_newbie: number;
  normal_college_student: number;
  new_to_professional_life: number;
  veteran_tech_expert: number;
  average: number;
  visibility: "visible" | "not_visible";
  evidence: string;
}

export interface Profile {
  rank: number;
  name: string;
  branch: string;
  roll_number: string;
  vertical: string;
  year: YearKey;
  linkedin_url: string;
  treat_statement: string;
  status: "evaluated" | "unreachable" | "partially_visible";
  final_score: number;
  persona_scores: Record<PersonaKey, number>;
  factor_scores: Record<FactorKey, FactorScore>;
  persona_impressions: Record<PersonaKey, string>;
  strengths: string[];
  improvements: Record<PersonaKey, string[]> & { priority_top_5: string[] };
  unreachable_reason?: string;
  profile_image_url?: string;
}

export interface ProfileRecord extends Profile {
  id: string;
  quoteIndex: number;
}

export const PERSONA_META: Record<
  PersonaKey,
  { label: string; shortLabel: string; description: string }
> = {
  tech_newbie: {
    label: "Tech Newbie",
    shortLabel: "Newbie",
    description: "Clarity, friendliness, visual polish, and approachability",
  },
  normal_college_student: {
    label: "Normal College Student",
    shortLabel: "Student",
    description: "Peer comparison, clubs, projects, certs, and balanced effort",
  },
  new_to_professional_life: {
    label: "New to Professional Life",
    shortLabel: "Junior Pro",
    description: "Proof of work, internships, results, and recruiter readiness",
  },
  veteran_tech_expert: {
    label: "Veteran Tech Expert",
    shortLabel: "Veteran",
    description: "Technical depth, real repos, measurable impact, zero fluff",
  },
};

export const FACTOR_META: Record<FactorKey, { label: string }> = {
  profile_picture: { label: "Profile Picture" },
  banner_image: { label: "Banner Image" },
  headline_about_and_posts: { label: "Headline, About & Posts" },
  featured_section: { label: "Featured Section" },
  education_section: { label: "Education Section" },
  experience_and_projects: { label: "Experience & Projects" },
  linkedin_activeness: { label: "LinkedIn Activeness" },
  skills_section: { label: "Skills & Certifications" },
};
