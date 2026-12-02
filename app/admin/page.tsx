import Link from "next/link";
import { requireAdmin } from "@/lib/auth";

export default async function AdminPage() {
  const { supabase } = await requireAdmin();
  const [{ count: users }, { count: businesses }, { count: pendingBusinesses }, { count: jobs }, { count: pendingJobs }, { count: tickets }, { count: openTickets }] = await Promise.all([
    supabase.from("profiles").select("*",{count:"exact",head:true}),
    supabase.from("businesses").select("*",{count:"exact",head:true}),
    supabase.from("businesses").select("*",{count:"exact",head:true}).eq("status","pending"),
    supabase.from("jobs").select("*",{count:"exact",head:true}),
    supabase.from("jobs").select("*",{count:"exact",head:true}).eq("status","pending"),
    supabase.from("support_tickets").select("*",{count:"exact",head:true}),
    supabase.from("support_tickets").select("*",{count:"exact",head:true}).in("status",["open","in_progress"]),
  ]);
  return <main className="app-shell"><aside className="sidebar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link><Link href="/admin" className="selected">Admin Overview</Link><Link href="/admin/users">Users</Link><Link href="/admin/businesses">Ganacsiyo</Link><Link href="/admin/jobs">Shaqooyin</Link><Link href="/admin/tickets">Support Tickets</Link></nav></aside><section className="workspace"><p className="eyebrow">MAAMULKA GUUD</p><h1>Admin Dashboard</h1><p className="muted">Tirooyinkani waxay ka yimaadaan database-ka, mana aha demo numbers.</p><div className="stats-grid"><article className="stat"><span>Users</span><strong>{users??0}</strong></article><article className="stat"><span>Ganacsiyo</span><strong>{businesses??0}</strong></article><article className="stat"><span>Ganacsiyo sugaya</span><strong>{pendingBusinesses??0}</strong></article><article className="stat"><span>Shaqooyin</span><strong>{jobs??0}</strong></article><article className="stat"><span>Shaqooyin sugaya</span><strong>{pendingJobs??0}</strong></article><article className="stat"><span>Support tickets</span><strong>{tickets??0}</strong></article><article className="stat"><span>Tickets furan</span><strong>{openTickets??0}</strong></article></div><div className="quick-grid"><Link className="quick-card" href="/admin/users"><b>Maamul users</b><span>Roles iyo status</span></Link><Link className="quick-card" href="/admin/businesses"><b>Ansixi ganacsiyada</b><span>Hubi business listings</span></Link><Link className="quick-card" href="/admin/jobs"><b>Ansixi shaqooyinka</b><span>Hubi job posts</span></Link><Link className="quick-card" href="/admin/tickets"><b>Maamul tickets</b><span>Ka jawaab codsiyada</span></Link></div></section></main>;
}
