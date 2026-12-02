import Link from "next/link";
import { PasswordUpdateForm } from "@/app/components/auth-form";
export default function ResetPasswordPage(){
 return <main className="auth-page"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><div><p className="eyebrow">NEW PASSWORD</p><h1>Deji password cusub</h1><p className="muted">Link-ga email-ka ku fur kadibna geli password cusub.</p><PasswordUpdateForm/><p className="muted"><Link href="/login">Ku noqo login</Link></p></div></main>;
}
