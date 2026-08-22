import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// SERVER-ONLY, and only for webhook/background code — never import this
// into a Client Component or anything that ships to the browser. It uses
// the service role key, which bypasses Row Level Security entirely, so
// every caller is responsible for its own authorization logic rather than
// relying on RLS. This is intentional: a payment webhook has no user
// session/cookie to authenticate with, so it must act as a trusted server
// process instead — its authority comes from verifying the payment
// provider's signature (see app/api/webhooks/payment/route.ts), not from
// auth.uid().
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "createAdminClient requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY " +
        "to be set. Add SUPABASE_SERVICE_ROLE_KEY to .env.local — see .env.example."
    );
  }

  return createSupabaseClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
