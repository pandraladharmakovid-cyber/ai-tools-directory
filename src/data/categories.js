// src/data/categories.js
// AI Tools Directory — Category Configuration
// Categories are derived from the canonical tools dataset.
// Counts are calculated automatically from tools.js.

import tools from "./tools";

const categoryMeta = {
  "3D, CAD, Architecture & Engineering": {
    id: "3d-cad-architecture-engineering",
    description:
      "Tools for 3D design, CAD, architecture, engineering, modeling, and visualization.",
    icon: "△",
  },

  "AI Agents & Automation": {
    id: "ai-agents-automation",
    description:
      "AI agents and automation tools that perform tasks, automate workflows, and connect services.",
    icon: "⚡",
  },

  "AI Assistants & Chat": {
    id: "ai-assistants-chat",
    description:
      "Conversational AI assistants, chatbots, and general-purpose AI interaction tools.",
    icon: "○",
  },

  "AI Audio & Voice": {
    id: "ai-audio-voice",
    description:
      "AI tools for voice generation, speech, transcription, audio creation, and audio editing.",
    icon: "◉",
  },

  "AI Coding & Developer Tools": {
    id: "ai-coding-developer-tools",
    description:
      "AI tools for programming, coding, debugging, development, and software engineering.",
    icon: "</>",
  },

  "AI Image & Design": {
    id: "ai-image-design",
    description:
      "AI tools for image generation, image editing, graphic design, and visual creation.",
    icon: "✦",
  },

  "AI Research & Knowledge": {
    id: "ai-research-knowledge",
    description:
      "Tools for research, information discovery, knowledge management, analysis, and learning.",
    icon: "⌕",
  },

  "AI Video": {
    id: "ai-video",
    description:
      "AI tools for video generation, editing, enhancement, animation, and video production.",
    icon: "▶",
  },

  "AI Writing & SEO": {
    id: "ai-writing-seo",
    description:
      "AI tools for writing, rewriting, copywriting, SEO, text optimization, and content creation.",
    icon: "✎",
  },

  "Assets, Media & Creative Resources": {
    id: "assets-media-creative-resources",
    description:
      "Creative assets, media libraries, resources, references, and supporting creative tools.",
    icon: "▧",
  },

  "Business, Sales & Marketing AI": {
    id: "business-sales-marketing-ai",
    description:
      "AI tools for business operations, sales, customer support, marketing, and growth.",
    icon: "◫",
  },

  "Education & Learning": {
    id: "education-learning",
    description:
      "Tools for studying, teaching, courses, practice, tutoring, and learning.",
    icon: "◇",
  },

  "Games & Entertainment": {
    id: "games-entertainment",
    description:
      "AI-powered games, interactive experiences, entertainment, and fun tools.",
    icon: "◆",
  },

  "Lifestyle, Food, Fitness & Home": {
    id: "lifestyle-food-fitness-home",
    description:
      "Tools for everyday life, food, fitness, personal activities, and home-related tasks.",
    icon: "⌂",
  },

  "Maps, Geography & Simulation": {
    id: "maps-geography-simulation",
    description:
      "Tools for maps, geography, simulations, exploration, spatial data, and virtual experiences.",
    icon: "◎",
  },

  "Marketing, Design & Content Tools": {
    id: "marketing-design-content-tools",
    description:
      "Tools for marketing campaigns, content production, design workflows, and creative work.",
    icon: "✧",
  },

  "Other / Needs Classification": {
    id: "other-needs-classification",
    description:
      "Tools that do not yet fit cleanly into one of the primary directory categories.",
    icon: "◈",
  },

  "Productivity & Collaboration": {
    id: "productivity-collaboration",
    description:
      "Tools that help individuals and teams organize work, manage tasks, and collaborate efficiently.",
    icon: "↗",
  },

  "Utilities & Web Tools": {
    id: "utilities-web-tools",
    description:
      "Useful online utilities, converters, generators, productivity utilities, and miscellaneous web tools.",
    icon: "⚙",
  },

  "Needs Classification": {
    id: "needs-classification",
    description:
      "Tools awaiting final placement into one of the directory's primary categories.",
    icon: "?",
  },
};

// Count categories directly from the canonical tools dataset.
const categoryCounts = tools.reduce((counts, tool) => {
  const category = tool.category;

  if (category) {
    counts[category] = (counts[category] || 0) + 1;
  }

  return counts;
}, {});

// Build the category list from the categories actually present in tools.js.
const categories = Object.entries(categoryCounts)
  .map(([name, count]) => {
    const meta = categoryMeta[name];

    return {
      id:
        meta?.id ||
        name
          .toLowerCase()
          .trim()
          .replace(/&/g, "and")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
      name,
      description:
        meta?.description ||
        `AI tools and resources related to ${name}.`,
      icon: meta?.icon || "✦",
      count,
    };
  })
  .sort((a, b) => b.count - a.count);

export default categories;