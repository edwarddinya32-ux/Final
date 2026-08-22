import { createClient } from "@/lib/supabase/client";
import { SupabaseNotConfiguredError } from "@/lib/supabase/errors";

export interface AuthResult {
  success: boolean;
  error?: string;
}

// Every method here catches SupabaseNotConfiguredError and returns a
// friendly, consistent AuthResult instead of throwing — so form components
// can just render result.error without knowing why it failed.
export const authService = {
  async signUp(email: string, password: string, name: string): Promise<AuthResult> {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err) {
      return { success: false, error: friendlyMessage(err) };
    }
  },

  async signIn(email: string, password: string): Promise<AuthResult> {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err) {
      return { success: false, error: friendlyMessage(err) };
    }
  },

  async signOut(): Promise<AuthResult> {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err) {
      return { success: false, error: friendlyMessage(err) };
    }
  },

  async sendPasswordReset(email: string): Promise<AuthResult> {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/account`,
      });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err) {
      return { success: false, error: friendlyMessage(err) };
    }
  },

  async updatePassword(newPassword: string): Promise<AuthResult> {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err) {
      return { success: false, error: friendlyMessage(err) };
    }
  },

  async updateProfile(fields: { name?: string }): Promise<AuthResult> {
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ data: fields });
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (err) {
      return { success: false, error: friendlyMessage(err) };
    }
  },

  async getCurrentUser() {
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      return user;
    } catch {
      return null;
    }
  },
};

function friendlyMessage(err: unknown): string {
  if (err instanceof SupabaseNotConfiguredError) {
    return "Sign-in isn't connected yet — the course creator still needs to link a Supabase project.";
  }
  return "Something went wrong. Please try again.";
}
