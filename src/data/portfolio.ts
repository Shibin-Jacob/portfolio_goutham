export const HERO_PORTRAIT_URL = "/images/hero-portrait.jpg";

export interface SkillCard {
  title: string;
  subtitle: string;
  icon: string;
  capabilities: string[];
  tools: string[];
}

export const SKILL_CARDS: SkillCard[] = [
  {
    title: "Graphic & Carousel Design",
    subtitle: "Carousels, Typography & Layout",
    icon: "palette",
    capabilities: [
      "Social Media Carousel Design",
      "Typography & Clean Layouts",
      "Visual Hierarchy",
      "Organizing Complex Info Clearly",
      "Color Coordination",
      "Consistent Brand Styling",
    ],
    tools: [],
  },
  {
    title: "Motion Graphics",
    subtitle: "Early-Stage Mobile Experiments",
    icon: "animation",
    capabilities: [
      "Basic Motion Graphics",
      "Kinetic Typography Studies",
      "Keyframe Animation & Easing",
      "Text Transitions",
      "Rhythmic Pacing",
      "Mobile-First Motion Practice",
    ],
    tools: [],
  },
];

export interface GoalItem {
  label: string;
  timeframe: string;
  title: string;
  description: string;
}

export const PERSONAL_GOALS: GoalItem[] = [
  {
    label: "Right Now",
    timeframe: "2026",
    title: "Ship More Real-World Work",
    description:
      "Take on more hands-on social media and graphic design projects where clear, thoughtful visuals help ideas land.",
  },
  {
    label: "Next Up",
    timeframe: "2026 — 2027",
    title: "Level Up My Motion Work",
    description:
      "Keep practicing keyframe animation and motion design so I can pair strong static layouts with engaging movement.",
  },
  {
    label: "Big Picture",
    timeframe: "Ongoing",
    title: "Grow as a Visual Storyteller",
    description:
      "Keep learning through real projects, honest feedback, and collaborations—building a sharper eye with every piece I put out.",
  },
];
