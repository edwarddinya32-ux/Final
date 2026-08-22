import {
  courseMeta as ebookCourseMeta,
  modules as ebookModules,
} from "./create-and-sell-your-ebook/modules";
import {
  totalLessonCount as ebookLessonCount,
  getContinueLesson as ebookContinueLesson,
} from "./create-and-sell-your-ebook/course";

export interface CourseRegistryEntry {
  slug: string;
  title: string;
  moduleCount: number;
  firstModuleTitle: string;
  totalLessons: number;
  getContinueHref: (completedLessonIds: string[]) => string;
}

// Add new courses here as they're built — nothing in the dashboard or
// course-listing UI needs to change, it just loops over this array.
export const allCourses: CourseRegistryEntry[] = [
  {
    slug: ebookCourseMeta.slug,
    title: ebookCourseMeta.title,
    moduleCount: ebookModules.length,
    firstModuleTitle: ebookModules[0].title,
    totalLessons: ebookLessonCount(),
    getContinueHref: (completedLessonIds) => {
      const lesson = ebookContinueLesson(completedLessonIds);
      if (!lesson) return `/courses/${ebookCourseMeta.slug}`;
      return `/courses/${ebookCourseMeta.slug}/${lesson.moduleSlug}/${lesson.lessonSlug}`;
    },
  },
];
