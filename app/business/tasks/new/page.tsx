import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { BusinessTaskForm } from "@/app/components/module-forms";

export default async function NewBusinessTaskPage() {
  const { supabase, user } = await requireUser();
  const { data } = await supabase.from("businesses").select("id,name").eq("owner_id",user.id).eq("status","approved").order("name");
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">BUSINESS MANAGEMENT</p><h1>Ku dar hawl ganacsi</h1>{data?.length?<BusinessTaskForm businesses={data}/>:<p className="empty">Marka hore diiwaangeli ganacsi oo sug ansixintiisa.</p>}</section></main>;
}
