// All content sourced directly from Shyam Vithlani's CV.
// Placeholders are used only where the CV does not provide a value.

export const profile = {
  name: "Shyam Vithlani",
  initials: "SMV",
  title: "GenAI Creative Director",
  tagline: "Crafting cinematic AI-powered visual experiences.",
  location: "Mumbai",
  email: "shyamvithlani16@gmail.com",
  phone: "+91 77384 10414",
  linkedin: null as string | null, // Not provided in CV
  resumeFile: "/Shyam_Vithlani_Resume.pdf",
};

export const about = {
  paragraph:
    "I work at the intersection of cinematography, visual direction, and generative AI. Over the past seven years, I have shaped stories through character, atmosphere, rhythm, and performance. My practice combines production experience with emerging tools to create polished visual worlds for promos, reels, and narrative-led campaigns.",
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "PocketFM Entertainment",
    role: "Assistant Creative Director",
    period: "Mar 2026 — Jun 2026",
    points: [
      "Conceptualized and developed AI-generated promotional creatives for fiction-based stories across multiple genres.",
      "Translated story narratives into visually engaging campaigns designed to capture audience attention and drive engagement.",
      "Created cinematic visual concepts highlighting key emotional and narrative hooks within stories.",
      "Leveraged generative AI tools to streamline creative production while maintaining storytelling quality.",
    ],
  },
  {
    company: "Self Employed",
    role: "GenAI Creator",
    period: "Oct 2023 — Mar 2026",
    points: [
      "Managed end-to-end photography projects — concept development, client communication, shooting, and post-production.",
      "Tested and adopted new AI tools for detailed, high-fidelity looks.",
      "Produced visual content for weddings, events, and portrait sessions.",
      "Enhanced image quality through professional editing and retouching workflows.",
    ],
  },
  {
    company: "T.S. Photography",
    role: "Photographer / Cinematographer",
    period: "Mar 2020 — Oct 2023",
    points: [
      "Undertook cinematic shoots with disciplined timing and planning.",
      "Managed end-to-end photography projects from concept to post-production.",
      "Produced visual content for weddings, events, and portrait sessions.",
      "Handled post-production entirely in Adobe software (Premiere, Lightroom, After Effects).",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  // Path/URL to a thumbnail image, or null when the project is presented without media.
  thumbnail: string | null;
  // External link opened in a new tab. Edit this to point a card elsewhere.
  href: string;
};

// Single source of truth for the "Featured Work" cards — add, remove, or
// edit entries here to update the section without touching any component code.
export const projects: Project[] = [
  {
    title: "Showreel",
    description: "A concise reel of cinematic AI work across character, atmosphere, and story.",
    thumbnail: null,
    href: "https://vimeo.com/1206804414?share=copy&fl=sv&fe=ci",
  },
  {
    title: "Promos",
    description: "Short-form campaigns shaped around fiction stories, emotion, and audience pull.",
    thumbnail: null,
    href: "https://vimeo.com/user260654887",
  },
  {
    title: "YouTube",
    description: "Generative video experiments, workflow studies, and long-form visual pieces.",
    thumbnail: null,
    href: "https://www.youtube.com/@shyamvithlani7906",
  },
];

export const skills: string[] = [
  "Generative AI Video Creation",
  "AI Storytelling",
  "Character Design",
  "Text-to-Image (T2I)",
  "Image-to-Video (I2V)",
  "Visual Development",
  "Cinematic Shot Design",
  "AI Film Production",
  "Emotional Performance Direction",
  "Creative Collaboration",
  "Visual Storytelling",
  "Quality Control",
];

export const software: string[] = [
  "Kling AI",
  "Midjourney",
  "Magnific AI",
  "Google AI Studio",
  "Google Flow",
  "Seedream",
  "Grok",
  "Adobe Premiere",
  "Adobe Lightroom",
  "Adobe After Effects",
];

export const education = [
  { degree: "Graduate", institution: "Mumbai University", year: "2015" },
  { degree: "HSC", institution: "Reheja College", year: "2012" },
  { degree: "SSC", institution: "SVP School", year: "2010" },
];

export const languages: string[] = ["Hindi", "Gujarati", "Marathi", "English"];
