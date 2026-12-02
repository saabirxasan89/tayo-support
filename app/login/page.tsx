import Link from "next/link";
import { AuthForm } from "@/app/components/auth-form";

export default function LoginPage() {
  return <main className="auth-page"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><div><p className="eyebrow">KU SOO DHAWOOW</p><h1>Gal akoonkaaga</h1><p className="muted">Ma lihid akoon? <Link href="/signup">Isdiiwaangeli</Link></p><p className="muted"><Link href="/forgot-password">Ilowday password-ka?</Link></p><AuthForm mode="login"/><p className="muted"><Link href="/forgot-password">Ilowday password-ka?</Link></p></div></main>;
}
