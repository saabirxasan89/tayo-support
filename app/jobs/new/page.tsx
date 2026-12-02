import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { JobForm } from "@/app/components/forms";

export default async function NewJobPage() {
  await requireUser();
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">EMPLOYER PORTAL</p><h1>Gudbi fursad shaqo</h1><p className="muted">Shaqo kasta waxay sugaysaa ansixinta maamulka ka hor inta aan dadweynaha loo bandhigin.</p><JobForm/></section></main>;
}
