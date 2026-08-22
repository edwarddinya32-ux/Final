// Module-level metadata for "How to Create and Sell Your Own eBook".
// Full lesson content, exercises, AI prompts, and quizzes for each module
// live in sibling files (module-1.ts, module-2.ts, ...) added in later steps.
// This file only carries what the landing page and course dashboard need.

export interface ModuleSummary {
  number: number;
  slug: string;
  title: string;
  stage: string;
  description: string;
}

export const courseMeta = {
  slug: "create-and-sell-your-ebook",
  title: "How to Create and Sell Your Own eBook",
  heroHeadline: "Turn Your Knowledge Into a Digital Product",
  heroSubtitle:
    "A 13-module course that walks you from a raw idea to a published, sellable eBook — the same journey used to build and launch a real digital product, one deliberate stage at a time.",
};

// The pipeline stages referenced throughout the course and used to drive
// the visual "build rail" on the landing page.
export const journeyStages = [
  "Idea",
  "Audience",
  "Research",
  "Planning",
  "Writing",
  "Editing",
  "Design",
  "Publishing",
  "Selling",
  "Marketing",
  "Growth",
];

export const modules: ModuleSummary[] = [
  {
    number: 1,
    slug: "module-1",
    title: "Meet Your Author & The Journey Ahead",
    stage: "Orientation",
    description:
      "Course front matter, how to use this course, and what a digital product actually is before you build one.",
  },
  {
    number: 2,
    slug: "module-2",
    title: "Finding Your Digital Product Idea",
    stage: "Idea",
    description: "Turn what you already know into a workable eBook idea.",
  },
  {
    number: 3,
    slug: "module-3",
    title: "Understanding Your Target Audience",
    stage: "Audience",
    description: "Define exactly who your eBook is for, and who it isn't for.",
  },
  {
    number: 4,
    slug: "module-4",
    title: "Researching Your Topic",
    stage: "Research",
    description: "Validate the idea and gather the material your eBook needs.",
  },
  {
    number: 5,
    slug: "module-5",
    title: "Planning Your eBook",
    stage: "Planning",
    description: "Build a chapter-by-chapter outline before you write a word.",
  },
  {
    number: 6,
    slug: "module-6",
    title: "Writing Your eBook",
    stage: "Writing",
    description: "Move from outline to a complete first draft.",
  },
  {
    number: 7,
    slug: "module-7",
    title: "Using AI to Create & Improve Your eBook",
    stage: "Writing",
    description: "Use AI tools responsibly to draft, expand, and refine your work.",
  },
  {
    number: 8,
    slug: "module-8",
    title: "Editing & Professionalizing Your eBook",
    stage: "Editing",
    description: "Structural edits, line edits, and a professional proofread pass.",
  },
  {
    number: 9,
    slug: "module-9",
    title: "Designing Your eBook",
    stage: "Design",
    description: "Cover design, interior layout, and formatting that reads well.",
  },
  {
    number: 10,
    slug: "module-10",
    title: "Finalizing Your eBook",
    stage: "Design",
    description: "Final proofing, export, and file preparation for sale.",
  },
  {
    number: 11,
    slug: "module-11",
    title: "Publishing & Selling Your eBook",
    stage: "Publishing",
    description: "Choose a platform, set up your listing, and go live.",
  },
  {
    number: 12,
    slug: "module-12",
    title: "Marketing Your eBook",
    stage: "Marketing",
    description: "Get your first readers and buyers without a big audience.",
  },
  {
    number: 13,
    slug: "module-13",
    title: "Building a Digital Product Business",
    stage: "Growth",
    description: "Turn a single eBook launch into a repeatable, growing business.",
  },
];

export const finalProject = {
  title: "Create Your First Digital Product",
  description:
    "Apply every module to a real eBook, from idea through to a live, sellable listing.",
  checklist: [
    "Product idea",
    "Target audience",
    "Customer problem",
    "Research",
    "eBook outline",
    "First draft",
    "Editing",
    "Cover",
    "Final eBook",
    "Product description",
    "Pricing plan",
    "Publishing plan",
    "Marketing plan",
  ],
};
