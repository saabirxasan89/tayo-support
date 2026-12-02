import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { BusinessForm } from "@/app/components/forms";

export default async function NewBusinessPage() {
  await requireUser();
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">BUSINESS REGISTRATION</p><h1>Diiwaangeli ganacsi</h1><p className="muted">Ganacsiga cusub wuxuu marka hore galayaa xaaladda pending, kadib admin ayaa xaqiijinaya.</p><BusinessForm/></section></main>;
}
