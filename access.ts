import { EnrollmentStatus } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/errors";

// No free preview: every module, including Module 1, requires enrollment.
// Payment happens before a student can start the course at all. Kept as
// an array (rather than removing the mechanism entirely) in case a free
// preview module is wanted again later — just add its slug here.
export const FREE_PREVIEW_MODULE_SLUGS: string[] = [];

export interface EnrollmentInfo {
  status: EnrollmentStatus;
  // True only when Supabase isn't connected at all — there's no account
  // system yet to gate against, so content stays open and the course page
  // says so plainly rather than pretending enrollment is being enforced.
  demoMode: boolean;
}

export async function getEnrollmentStatus(courseId: string): Promise<EnrollmentInfo> {
  if (!isSupabaseConfigured()) {
    return { status: "not_enrolled", demoMode: true };
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { status: "not_enrolled", demoMode: false };
  }

  const { data } = await supabase
    .from("enrollments")
    .select("status")
    .eq("user_id", user.id)
    .eq("course_id", courseId)
    .maybeSingle();

  return { status: (data?.status as EnrollmentStatus) ?? "not_enrolled", demoMode: false };
}

export interface AccessCheck {
  hasAccess: boolean;
  enrollmentStatus: EnrollmentStatus;
}

// This is the actual paywall enforcement — called from lesson and
// final-project Server Components *before* any paid content is rendered
// into the HTML, not as a client-side check that could be bypassed.
export async function checkCourseAccess(
  courseId: string,
  moduleSlug: string
): Promise<AccessCheck> {
  const { status, demoMode } = await getEnrollmentStatus(courseId);

  if (FREE_PREVIEW_MODULE_SLUGS.includes(moduleSlug) || demoMode) {
    return { hasAccess: true, enrollmentStatus: status };
  }

  return {
    hasAccess: status === "enrolled" || status === "completed",
    enrollmentStatus: status,
  };
}
