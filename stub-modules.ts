import { Module } from "@/lib/types";
import { modules as moduleSummaries } from "./modules";

// Modules 3–13 get their full lesson content, exercises, AI prompts, and
// quizzes built out the same way Module 2 was (see module-2.ts as the
// template). Until then, each one is a real, navigable Module object with
// a single honest "coming soon" lesson rather than fabricated teaching
// content — so the course/module/lesson routing works end-to-end today.
export const stubModules: Module[] = moduleSummaries
  .filter((m) => m.number >= 3)
  .map((summary) => ({
    id: summary.slug,
    number: summary.number,
    slug: summary.slug,
    title: summary.title,
    description: summary.description,
    objectives: [],
    lessons: [
      {
        id: `${summary.slug}-l1`,
        number: 1,
        slug: "lesson-1",
        title: "Coming Soon",
        estimatedMinutes: 0,
        content: `Lessons for "${summary.title}" haven't been written yet. ${summary.description}`,
        keyConcepts: [],
        examples: [],
        keyTakeaways: [],
      },
    ],
    quiz: {
      id: `${summary.slug}-quiz`,
      moduleId: summary.slug,
      questions: [],
    },
    resources: [],
  }));
