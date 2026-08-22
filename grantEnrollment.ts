import { createAdminClient } from "@/lib/supabase/admin";

interface GrantEnrollmentParams {
  userId: string;
  courseId: string;
  provider: string;
  providerReference: string;
  amountCents: number;
  currency: string;
}

// The one place that turns a verified payment into course access. Called
// only from server code that has already established the payment is real
// — the real webhook (after verifying the provider's signature) or the
// dev-only simulator (after verifying a real signed-in session, gated to
// non-production). Never called directly from anything the browser can
// trigger without one of those checks happening first.
export async function grantEnrollment(params: GrantEnrollmentParams): Promise<void> {
  const supabase = createAdminClient();

  await supabase.from("payments").insert({
    user_id: params.userId,
    course_id: params.courseId,
    amount_cents: params.amountCents,
    currency: params.currency,
    provider: params.provider,
    provider_reference: params.providerReference,
    status: "succeeded",
  });

  await supabase.from("enrollments").upsert(
    {
      user_id: params.userId,
      course_id: params.courseId,
      status: "enrolled",
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,course_id" }
  );
}
