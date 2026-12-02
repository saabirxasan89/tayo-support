import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { ServiceListingForm } from "@/app/components/module-forms";

export default async function NewServicePage() {
  await requireUser();
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/services">Suuqa adeegyada</Link><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">PROVIDER PORTAL</p><h1>Soo bandhig adeeg</h1><p className="muted">Adeegga wuxuu sugayaa xaqiijin ka hor inta aan dadweynaha loo bandhigin.</p><ServiceListingForm/></section></main>;
}
