import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { EventForm } from "@/app/components/module-forms";

export default async function NewEventPage() {
  await requireUser();
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/events">Dhacdooyinka</Link><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">EVENT ORGANIZER</p><h1>Gudbi dhacdo</h1><EventForm/></section></main>;
}
