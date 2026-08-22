import { FinalProjectState } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { authService } from "@/services/authService";

const PREFIX = "dpl:final-project:"; // Digital Profit Lab

// Same dual-mode pattern as the other services: Supabase's
// `course_completions` table when signed in, localStorage otherwise.

function storageKey(courseSlug: string) {
  return `${PREFIX}${courseSlug}`;
}

function empty(courseSlug: string): FinalProjectState {
  return { courseSlug, completedItems: [], notes: {} };
}

function readLocal(courseSlug: string): FinalProjectState {
  if (typeof window === "undefined") return empty(courseSlug);
  try {
    const raw = window.localStorage.getItem(storageKey(courseSlug));
    return raw ? (JSON.parse(raw) as FinalProjectState) : empty(courseSlug);
  } catch {
    return empty(courseSlug);
  }
}

function writeLocal(state: FinalProjectState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(state.courseSlug), JSON.stringify(state));
}

async function readRemote(courseSlug: string, userId: string): Promise<FinalProjectState> {
  const supabase = createClient();
  const { data } = await supabase
    .from("course_completions")
    .select("completed_items, notes, completed_at")
    .eq("user_id", userId)
    .eq("course_id", courseSlug)
    .maybeSingle();
  if (!data) return empty(courseSlug);

  return {
    courseSlug,
    completedItems: (data.completed_items as string[]) ?? [],
    notes: (data.notes as Record<string, string>) ?? {},
    completedAt: data.completed_at ?? undefined,
  };
}

async function writeRemote(state: FinalProjectState, userId: string): Promise<void> {
  const supabase = createClient();
  await supabase.from("course_completions").upsert(
    {
      user_id: userId,
      course_id: state.courseSlug,
      completed_items: state.completedItems,
      notes: state.notes,
      completed_at: state.completedAt ?? null,
    },
    { onConflict: "user_id,course_id" }
  );
}

export const finalProjectService = {
  async getState(courseSlug: string): Promise<FinalProjectState> {
    const user = await authService.getCurrentUser();
    if (!user) return readLocal(courseSlug);
    return readRemote(courseSlug, user.id);
  },

  async toggleItem(
    courseSlug: string,
    item: string,
    checklist: string[]
  ): Promise<FinalProjectState> {
    const user = await authService.getCurrentUser();
    const state = user ? await readRemote(courseSlug, user.id) : readLocal(courseSlug);

    const alreadyDone = state.completedItems.includes(item);
    state.completedItems = alreadyDone
      ? state.completedItems.filter((i) => i !== item)
      : [...state.completedItems, item];

    const nowComplete = checklist.every((c) => state.completedItems.includes(c));
    state.completedAt = nowComplete
      ? state.completedAt ?? new Date().toISOString()
      : undefined;

    if (user) await writeRemote(state, user.id);
    else writeLocal(state);
    return state;
  },

  async saveNote(courseSlug: string, item: string, note: string): Promise<FinalProjectState> {
    const user = await authService.getCurrentUser();
    const state = user ? await readRemote(courseSlug, user.id) : readLocal(courseSlug);
    state.notes[item] = note;

    if (user) await writeRemote(state, user.id);
    else writeLocal(state);
    return state;
  },

  async reset(courseSlug: string): Promise<FinalProjectState> {
    const fresh = empty(courseSlug);
    const user = await authService.getCurrentUser();
    if (!user) {
      writeLocal(fresh);
      return fresh;
    }

    const supabase = createClient();
    await supabase
      .from("course_completions")
      .delete()
      .eq("user_id", user.id)
      .eq("course_id", courseSlug);
    return fresh;
  },
};
