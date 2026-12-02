import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { SupportTicketForm } from "@/app/components/forms";

export default async function SupportPage() {
  await requireUser();
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">CUSTOMER CARE</p><h1>Taageerada macaamiisha</h1><p className="muted">Gudbi su'aal ama cabasho. Codsiga waxaa lagu kaydinayaa akoonkaaga.</p><SupportTicketForm/></section></main>;
}
