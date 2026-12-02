import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { AppointmentForm } from "@/app/components/module-forms";

export default async function NewAppointmentPage() {
  await requireUser();
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">APPOINTMENTS</p><h1>Codso ballan</h1><p className="muted">Waxaad u baahan tahay User ID-ga adeeg-bixiyaha si aad ballan ugu dirto. Directory provider iyo jadwalka firaaqada weli lama dhisin.</p><AppointmentForm/></section></main>;
}
