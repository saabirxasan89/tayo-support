import Link from "next/link";
import { AuthForm } from "@/app/components/auth-form";

export default function SignupPage() {
  return <main className="auth-page"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><div><p className="eyebrow">BILAABO MAANTA</p><h1>Samee akoon cusub</h1><p className="muted">Akoon hore ma leedahay? <Link href="/login">Gal halkan</Link></p><AuthForm mode="signup"/></div></main>;
}
