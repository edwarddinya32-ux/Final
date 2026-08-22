import { QuizAttempt } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { authService } from "@/services/authService";

const PREFIX = "dpl:quiz:"; // Digital Profit Lab

// Same dual-mode pattern as progressService: Supabase's `quiz_attempts`
// table when signed in, localStorage otherwise.

function storageKey(quizId: string) {
  return `${PREFIX}${quizId}`;
}

function readLocal(quizId: string): QuizAttempt | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(storageKey(quizId));
    return raw ? (JSON.parse(raw) as QuizAttempt) : null;
  } catch {
    return null;
  }
}

function writeLocal(attempt: QuizAttempt) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(attempt.quizId), JSON.stringify(attempt));
}

export const quizService = {
  async getLatestAttempt(quizId: string): Promise<QuizAttempt | null> {
    const user = await authService.getCurrentUser();
    if (!user) return readLocal(quizId);

    const supabase = createClient();
    const { data } = await supabase
      .from("quiz_attempts")
      .select("quiz_id, module_id, answers, score, total, completed_at")
      .eq("user_id", user.id)
      .eq("quiz_id", quizId)
      .maybeSingle();
    if (!data) return null;

    return {
      quizId: data.quiz_id,
      moduleId: data.module_id,
      answers: data.answers as number[],
      score: data.score,
      total: data.total,
      completedAt: data.completed_at,
    };
  },

  async submitAttempt(
    quizId: string,
    moduleId: string,
    answers: number[],
    correctIndices: number[]
  ): Promise<QuizAttempt> {
    const score = answers.reduce(
      (sum, answer, i) => sum + (answer === correctIndices[i] ? 1 : 0),
      0
    );
    const attempt: QuizAttempt = {
      quizId,
      moduleId,
      answers,
      score,
      total: correctIndices.length,
      completedAt: new Date().toISOString(),
    };

    const user = await authService.getCurrentUser();
    if (!user) {
      writeLocal(attempt);
      return attempt;
    }

    const supabase = createClient();
    await supabase.from("quiz_attempts").upsert(
      {
        user_id: user.id,
        quiz_id: quizId,
        module_id: moduleId,
        answers,
        score: attempt.score,
        total: attempt.total,
        completed_at: attempt.completedAt,
      },
      { onConflict: "user_id,quiz_id" }
    );
    return attempt;
  },

  async clearAttempt(quizId: string): Promise<void> {
    const user = await authService.getCurrentUser();
    if (!user) {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(storageKey(quizId));
      }
      return;
    }

    const supabase = createClient();
    await supabase.from("quiz_attempts").delete().eq("user_id", user.id).eq("quiz_id", quizId);
  },
};
