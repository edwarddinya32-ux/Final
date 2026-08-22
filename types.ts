// Core domain types.
// These mirror the Supabase database schema described in DESIGN.md so that
// the same shapes can move from static /data files (prototype) to real
// database rows (production) without touching UI components.

export type EnrollmentStatus = "not_enrolled" | "enrolled" | "completed";

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  heroSubtitle: string;
  modules: Module[];
  finalProject: FinalProject;
}

export interface Module {
  id: string;
  number: number;
  slug: string;
  title: string;
  description: string;
  objectives: string[];
  lessons: Lesson[];
  quiz: Quiz;
  resources: Resource[];
}

export interface Lesson {
  id: string;
  number: number;
  slug: string;
  title: string;
  estimatedMinutes: number;
  content: string;
  keyConcepts: string[];
  examples: string[];
  exercise?: Exercise;
  aiPrompt?: AIPrompt;
  keyTakeaways: string[];
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  fields: ExerciseField[];
}

export interface ExerciseField {
  id: string;
  label: string;
  placeholder?: string;
  type: "text" | "textarea";
}

export interface AIPrompt {
  id: string;
  purpose: string;
  prompt: string;
}

export interface Quiz {
  id: string;
  moduleId: string;
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  type: "multiple_choice" | "true_false" | "scenario";
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Resource {
  id: string;
  title: string;
  kind: "worksheet" | "pdf" | "video" | "checklist";
  status: "available" | "coming_soon";
  url?: string;
}

export interface FinalProject {
  id: string;
  title: string;
  description: string;
  checklist: string[];
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
}

export interface LessonProgress {
  lessonId: string;
  completed: boolean;
  completedAt?: string;
}

export interface CourseProgress {
  courseId: string;
  enrollmentStatus: EnrollmentStatus;
  completedLessonIds: string[];
  lastLessonId?: string;
}

export interface QuizAttempt {
  quizId: string;
  moduleId: string;
  answers: number[];
  score: number;
  total: number;
  completedAt: string;
}

export type ExerciseResponses = Record<string, string>;

export interface FinalProjectState {
  courseSlug: string;
  completedItems: string[];
  notes: Record<string, string>;
  completedAt?: string;
}
