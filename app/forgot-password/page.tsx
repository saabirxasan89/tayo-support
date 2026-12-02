import Link from "next/link";
import { PasswordResetRequestForm } from "@/app/components/auth-form";
export default function ForgotPasswordPage(){
 return <main className="auth-page"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><div><p className="eyebrow">ACCOUNT RECOVERY</p><h1>Ilowday password-ka?</h1><p className="muted">Email-kaaga geli si link dib-u-dejin ah laguugu diro.</p><PasswordResetRequestForm/><p className="muted"><Link href="/login">Ku noqo login</Link></p></div></main>;
}
