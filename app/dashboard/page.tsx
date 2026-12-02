import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { signOut } from "@/app/actions";

export default async function DashboardPage() {
  const { supabase, user, profile } = await requireUser();
  const [{ count: businessCount }, { count: jobCount }, { count: ticketCount }, { data: businesses }, { data: tickets }] = await Promise.all([
    supabase.from("businesses").select("*", { count: "exact", head: true }).eq("owner_id", user.id),
    supabase.from("jobs").select("*", { count: "exact", head: true }).eq("employer_id", user.id),
    supabase.from("support_tickets").select("*", { count: "exact", head: true }).eq("user_id", user.id),
    supabase.from("businesses").select("id,name,status,city,created_at").eq("owner_id", user.id).order("created_at", { ascending: false }).limit(5),
    supabase.from("support_tickets").select("id,subject,status,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
  ]);
  return <main className="app-shell"><aside className="sidebar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard" className="selected">Dashboard</Link><Link href="/jobs">Shaqooyin</Link><Link href="/businesses">Ganacsiyo</Link><Link href="/support">Taageero</Link>{profile?.role==="admin"&&<Link href="/admin">Admin Panel</Link>}</nav><form action={signOut}><button className="button secondary full">Ka bax</button></form></aside><section className="workspace"><div className="page-top"><div><p className="eyebrow">AKOONKAAGA</p><h1>Ku soo dhowow, {profile?.full_name || user.email}</h1><p className="muted">Halkan ayaad ka maamuli kartaa adeegyadaada TAYO.</p></div><span className="role-chip">{profile?.role || "user"}</span></div><div className="stats-grid"><article className="stat"><span>Ganacsiyada</span><strong>{businessCount ?? 0}</strong></article><article className="stat"><span>Shaqooyinka aad dirtay</span><strong>{jobCount ?? 0}</strong></article><article className="stat"><span>Codsiyada taageero</span><strong>{ticketCount ?? 0}</strong></article></div><div className="quick-grid"><Link className="quick-card" href="/businesses/new"><b>+ Diiwaangeli ganacsi</b><span>Ku dar ganacsigaaga</span></Link><Link className="quick-card" href="/jobs/new"><b>+ Gudbi shaqo</b><span>Shaqaale raadso</span></Link><Link className="quick-card" href="/support"><b>+ Codso taageero</b><span>La xiriir kooxda TAYO</span></Link></div><div className="content-grid"><section className="panel"><h2>Ganacsiyadayda</h2>{businesses?.length?businesses.map(b=><div className="list-row" key={b.id}><b>{b.name}</b><span>{b.city} · {b.status}</span></div>):<p className="muted">Weli ganacsi ma diiwaangelin.</p>}</section><section className="panel"><h2>Codsiyadayda taageero</h2>{tickets?.length?tickets.map(t=><div className="list-row" key={t.id}><b>{t.subject}</b><span>{t.status}</span></div>):<p className="muted">Weli codsi ma dirin.</p>}</section></div></section></main>;
}
