export type SectionId = 
  | "home" 
  | "about" 
  | "atlas"
  | "foundations" 
  | "skills" 
  | "projects" 
  | "academic" 
  | "academic-work"
  | "interests"
  | "focus" 
  | "github"
  | "contact";

export interface NavSection {
  id: SectionId;
  label: string;
  shortLabel?: string;
}

export const SECTIONS: NavSection[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "atlas", label: "Atlas", shortLabel: "Atlas" },
  { id: "foundations", label: "Foundations" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "academic", label: "Academic" },
  { id: "academic-work", label: "Coursework" },
  { id: "interests", label: "Interests" },
  { id: "focus", label: "Goals & Learning" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" }
];
