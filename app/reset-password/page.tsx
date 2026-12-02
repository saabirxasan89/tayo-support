import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

async function updatePassword(formData: FormData) {
  "use server";
  const password = String(formData.get("password") || "");
  if (password.length < 8) return;
  const supabase = await createClient();
  if (!supabase) return;
  await supabase.auth.updateUser({ password });
}

export default function ResetPasswordPage() {
  return <main className="auth-page"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><div><p className="eyebrow">NEW PASSWORD</p><h1>Deji password cusub</h1><form action={updatePassword} className="form-card"><label>Password cusub<input name="password" type="password" minLength={8} required/></label><button className="button primary">Cusboonaysii password</button></form></div></main>;
}
