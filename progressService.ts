import { CourseProgress, EnrollmentStatus } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { authService } from "@/services/authService";

const STORAGE_PREFIX = "dpl:progress:"; // Digital Profit Lab

// PROTOTYPE -> PRODUCTION: every method below checks for a signed-in
// Supabase user first (via authService.getCurrentUser, which already
// returns null when Supabase isn't configured or no one is signed in).
// Signed in -> reads/writes the `enrollments` / `lesson_progress` tables.
// Otherwise -> localStorage, so the app still works fully offline/signed
// out. Every UI component only ever calls progressService, so this file
// was the only thing that had to change to go from prototype to
// production.

function storageKey(courseId: string) {
  return `${STORAGE_PREFIX}${courseId}`;
}

function emptyProgress(courseId: string): CourseProgress {
  return {
    courseId,
    enrollmentStatus: "not_enrolled",
    completedLessonIds: [],
  };
}

function readLocal(courseId: string): CourseProgress {
  if (typeof window === "undefined") return emptyProgress(courseId);
  try {
    const raw = window.localStorage.getItem(storageKey(courseId));
    return raw ? (JSON.parse(raw) as CourseProgress) : emptyProgress(courseId);
  } catch {
    return emptyProgress(courseId);
  }
}

function writeLocal(progress: CourseProgress) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(progress.courseId), JSON.stringify(progress));
}

export const progressService = {
  async getProgress(courseId: string): Promise<CourseProgress> {
    const user = await authService.getCurrentUser();
    if (!user) return readLocal(courseId);

    const supabase = createClient();
    const [{ data: enrollment }, { data: rows }] = await Promise.all([
      supabase
        .from("enrollments")
        .select("status")
        .eq("user_id", user.id)
        .eq("course_id", courseId)
        .maybeSingle(),
      supabase
        .from("lesson_progress")
        .select("lesson_id, updated_at")
        .eq("user_id", user.id)
        .eq("course_id", courseId)
        .eq("completed", true)
        .order("updated_at", { ascending: true }),
    ]);

    const completedLessonIds = (rows ?? []).map((r) => r.lesson_id as string);

    return {
      courseId,
      enrollmentStatus: (enrollment?.status as EnrollmentStatus) ?? "not_enrolled",
      completedLessonIds,
      lastLessonId: completedLessonIds[completedLessonIds.length - 1],
    };
  },

  async markLessonComplete(courseId: string, lessonId: string): Promise<CourseProgress> {
    const user = await authService.getCurrentUser();
    if (!user) {
      const progress = readLocal(courseId);
      if (!progress.completedLessonIds.includes(lessonId)) {
        progress.completedLessonIds.push(lessonId);
      }
      progress.lastLessonId = lessonId;
      writeLocal(progress);
      return progress;
    }

    const supabase = createClient();
    await supabase.from("lesson_progress").upsert(
      {
        user_id: user.id,
        course_id: courseId,
        lesson_id: lessonId,
        completed: true,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,lesson_id" }
    );
    return progressService.getProgress(courseId);
  },

  async unmarkLessonComplete(courseId: string, lessonId: string): Promise<CourseProgress> {
    const user = await authService.getCurrentUser();
    if (!user) {
      const progress = readLocal(courseId);
      progress.completedLessonIds = progress.completedLessonIds.filter(
        (id) => id !== lessonId
      );
      writeLocal(progress);
      return progress;
    }

    const supabase = createClient();
    await supabase
      .from("lesson_progress")
      .update({ completed: false, updated_at: new Date().toISOString() })
      .eq("user_id", user.id)
      .eq("lesson_id", lessonId);
    return progressService.getProgress(courseId);
  },

  async setEnrollment(courseId: string, status: EnrollmentStatus): Promise<CourseProgress> {
    const user = await authService.getCurrentUser();
    if (!user) {
      const progress = readLocal(courseId);
      progress.enrollmentStatus = status;
      writeLocal(progress);
      return progress;
    }

    const supabase = createClient();
    await supabase.from("enrollments").upsert(
      {
        user_id: user.id,
        course_id: courseId,
        status,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,course_id" }
    );
    return progressService.getProgress(courseId);
  },

  async resetProgress(courseId: string): Promise<CourseProgress> {
    const user = await authService.getCurrentUser();
    if (!user) {
      const fresh = emptyProgress(courseId);
      writeLocal(fresh);
      return fresh;
    }

    const supabase = createClient();
    await Promise.all([
      supabase
        .from("lesson_progress")
        .delete()
        .eq("user_id", user.id)
        .eq("course_id", courseId),
      // As of Step 14's RLS policies, a user can't delete their own
      // enrollments row from the browser — this call is a harmless no-op
      // for a paying student, which is correct: "reset progress" should
      // clear lesson completion, not revoke paid access.
      supabase
        .from("enrollments")
        .delete()
        .eq("user_id", user.id)
        .eq("course_id", courseId),
    ]);
    return progressService.getProgress(courseId);
  },

  computePercentage(progress: CourseProgress, totalLessons: number): number {
    if (totalLessons <= 0) return 0;
    return Math.round(
      (progress.completedLessonIds.length / totalLessons) * 100
    );
  },

  computeModulePercentage(progress: CourseProgress, moduleLessonIds: string[]): number {
    if (moduleLessonIds.length === 0) return 0;
    const completed = moduleLessonIds.filter((id) =>
      progress.completedLessonIds.includes(id)
    ).length;
    return Math.round((completed / moduleLessonIds.length) * 100);
  },
};
