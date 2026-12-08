import { type EmailOtpType } from "@supabase/supabase-js";
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "../../../utils/supabase/server";

// Only allow same-origin relative paths ("/foo"), never "//evil.com" or "/\evil.com".
function safeNext(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return "/onboarding";
  }
  return value;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const code = searchParams.get("code");
  const next = safeNext(searchParams.get("next"));

  const redirectTo = (path: string) => NextResponse.redirect(new URL(path, request.url));

  try {
    const supabase = await createClient();

    if (tokenHash && type) {
      // Works across browsers: no PKCE code verifier needed.
      const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
      if (!error) return redirectTo(next);
    } else if (code) {
      // Only works when the link is opened in the same browser that signed up.
      const { error } = await supabase.auth.exchangeCodeForSession(code);
      if (!error) return redirectTo(next);
    }
  } catch {
    // fall through to error redirect
  }

  return redirectTo("/login?error=confirm");
}
