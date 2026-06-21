// Project ka structure define kiya
export interface Project {
  slug: string;
  title: string;
  description: string;
  date: string;
  tech: string[];
  githubUrl?: string;
}

// Skill ka structure define kiya
export interface Skill {
  name: string;
  category: "frontend" | "backend" | "tools";
  level: "advanced" | "intermediate";
}