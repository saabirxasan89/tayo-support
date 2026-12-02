import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

async function requestReset(formData: FormData) {
  "use server";
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const supabase = await createClient();
  if (!supabase || !email) return;
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/auth/callback?next=/reset-password` });
}

export default function ForgotPasswordPage() {
  return <main className="auth-page"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><div><p className="eyebrow">ACCOUNT RECOVERY</p><h1>Ilowday password-ka?</h1><p className="muted">Email-kaaga geli si link dib-u-dejin ah laguugu diro.</p><form action={requestReset} className="form-card"><label>Email<input name="email" type="email" required/></label><button className="button primary">Dir reset link</button></form><p className="muted"><Link href="/login">Ku noqo login</Link></p></div></main>;
}
