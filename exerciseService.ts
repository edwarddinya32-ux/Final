import { ExerciseResponses } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { authService } from "@/services/authService";

const PREFIX = "dpl:exercise:"; // Digital Profit Lab

// Same dual-mode pattern as progressService: Supabase's `exercise_responses`
// table when signed in, localStorage otherwise.

function storageKey(exerciseId: string) {
  return `${PREFIX}${exerciseId}`;
}

function readLocal(exerciseId: string): ExerciseResponses {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(storageKey(exerciseId));
    return raw ? (JSON.parse(raw) as ExerciseResponses) : {};
  } catch {
    return {};
  }
}

function writeLocal(exerciseId: string, responses: ExerciseResponses) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(exerciseId), JSON.stringify(responses));
}

export const exerciseService = {
  async getResponses(exerciseId: string): Promise<ExerciseResponses> {
    const user = await authService.getCurrentUser();
    if (!user) return readLocal(exerciseId);

    const supabase = createClient();
    const { data } = await supabase
      .from("exercise_responses")
      .select("responses")
      .eq("user_id", user.id)
      .eq("exercise_id", exerciseId)
      .maybeSingle();
    return (data?.responses as ExerciseResponses) ?? {};
  },

  async saveField(exerciseId: string, fieldId: string, value: string): Promise<ExerciseResponses> {
    const user = await authService.getCurrentUser();
    if (!user) {
      const responses = readLocal(exerciseId);
      responses[fieldId] = value;
      writeLocal(exerciseId, responses);
      return responses;
    }

    const supabase = createClient();
    const existing = await exerciseService.getResponses(exerciseId);
    const responses = { ...existing, [fieldId]: value };
    await supabase.from("exercise_responses").upsert(
      {
        user_id: user.id,
        exercise_id: exerciseId,
        responses,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,exercise_id" }
    );
    return responses;
  },

  async clear(exerciseId: string): Promise<void> {
    const user = await authService.getCurrentUser();
    if (!user) {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(storageKey(exerciseId));
      }
      return;
    }

    const supabase = createClient();
    await supabase
      .from("exercise_responses")
      .delete()
      .eq("user_id", user.id)
      .eq("exercise_id", exerciseId);
  },
};
