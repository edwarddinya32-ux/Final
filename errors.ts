// Thrown whenever code tries to talk to Supabase before a real project has
// been connected (i.e. NEXT_PUBLIC_SUPABASE_URL / ANON_KEY are unset).
// Callers catch this specifically so the UI can show a clear
// "not connected yet" message instead of a raw crash.
export class SupabaseNotConfiguredError extends Error {
  constructor() {
    super(
      "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and " +
        "NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local (see .env.example) to " +
        "enable authentication."
    );
    this.name = "SupabaseNotConfiguredError";
  }
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
