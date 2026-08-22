import { Course } from "@/lib/types";
import { courseMeta, finalProject as finalProjectMeta } from "./modules";
import { module1 } from "./module-1";
import { module2 } from "./module-2";
import { stubModules } from "./stub-modules";

export const course: Course = {
  id: courseMeta.slug,
  slug: courseMeta.slug,
  title: courseMeta.title,
  description: courseMeta.heroSubtitle,
  heroSubtitle: courseMeta.heroSubtitle,
  modules: [module1, module2, ...stubModules],
  finalProject: {
    id: "final-project",
    title: finalProjectMeta.title,
    description: finalProjectMeta.description,
    checklist: finalProjectMeta.checklist,
  },
};

export function getModule(moduleSlug: string) {
  return course.modules.find((m) => m.slug === moduleSlug);
}

export function getLesson(moduleSlug: string, lessonSlug: string) {
  const module = getModule(moduleSlug);
  const lesson = module?.lessons.find((l) => l.slug === lessonSlug);
  if (!module || !lesson) return undefined;
  return { module, lesson };
}

export interface LessonPointer {
  moduleSlug: string;
  lessonSlug: string;
  title: string;
}

// Finds the previous/next lesson, crossing module boundaries at the edges
// so "Next Lesson" from a module's last lesson lands on the next module's
// first lesson.
export function getAdjacentLessons(
  moduleSlug: string,
  lessonSlug: string
): { prev: LessonPointer | null; next: LessonPointer | null } {
  const moduleIndex = course.modules.findIndex((m) => m.slug === moduleSlug);
  if (moduleIndex === -1) return { prev: null, next: null };

  const currentModule = course.modules[moduleIndex];
  const lessonIndex = currentModule.lessons.findIndex(
    (l) => l.slug === lessonSlug
  );
  if (lessonIndex === -1) return { prev: null, next: null };

  let prev: LessonPointer | null = null;
  let next: LessonPointer | null = null;

  if (lessonIndex > 0) {
    const l = currentModule.lessons[lessonIndex - 1];
    prev = { moduleSlug: currentModule.slug, lessonSlug: l.slug, title: l.title };
  } else if (moduleIndex > 0) {
    const prevModule = course.modules[moduleIndex - 1];
    const l = prevModule.lessons[prevModule.lessons.length - 1];
    if (l) prev = { moduleSlug: prevModule.slug, lessonSlug: l.slug, title: l.title };
  }

  if (lessonIndex < currentModule.lessons.length - 1) {
    const l = currentModule.lessons[lessonIndex + 1];
    next = { moduleSlug: currentModule.slug, lessonSlug: l.slug, title: l.title };
  } else if (moduleIndex < course.modules.length - 1) {
    const nextModule = course.modules[moduleIndex + 1];
    const l = nextModule.lessons[0];
    if (l) next = { moduleSlug: nextModule.slug, lessonSlug: l.slug, title: l.title };
  }

  return { prev, next };
}

export function totalLessonCount(): number {
  return course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
}

// Finds the first lesson (in course order) not yet completed. If every
// lesson is complete, points at the last lesson in the course so
// "Continue Learning" still has somewhere sensible to go.
export function getContinueLesson(
  completedLessonIds: string[]
): LessonPointer | null {
  for (const module of course.modules) {
    for (const lesson of module.lessons) {
      if (!completedLessonIds.includes(lesson.id)) {
        return { moduleSlug: module.slug, lessonSlug: lesson.slug, title: lesson.title };
      }
    }
  }

  const lastModule = course.modules[course.modules.length - 1];
  const lastLesson = lastModule?.lessons[lastModule.lessons.length - 1];
  if (!lastLesson) return null;
  return {
    moduleSlug: lastModule.slug,
    lessonSlug: lastLesson.slug,
    title: lastLesson.title,
  };
}
