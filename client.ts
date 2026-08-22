import { createBrowserClient } from "@supabase/ssr";
import { SupabaseNotConfiguredError } from "./errors";

// Use inside Client Components only ("use client" files).
// Throws SupabaseNotConfiguredError until real project keys are set in
// .env.local — callers should catch that specifically (see authService.ts).
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new SupabaseNotConfiguredError();
  }

  return createBrowserClient(url, anonKey);
}
