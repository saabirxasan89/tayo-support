import Link from "next/link";
import { requireAdmin } from "@/lib/auth";

export default async function AdminPage(){
 const {supabase,roles}=await requireAdmin();
 const [{count:users},{count:organizations},{count:pendingOrganizations},{count:jobs},{count:pendingJobs},{count:tickets},{count:openTickets},{count:services},{count:events},{count:courses}] = await Promise.all([
  supabase.from("profiles").select("*",{count:"exact",head:true}),
  supabase.from("organizations").select("*",{count:"exact",head:true}),
  supabase.from("organizations").select("*",{count:"exact",head:true}).eq("status","pending"),
  supabase.from("job_posts").select("*",{count:"exact",head:true}),
  supabase.from("job_posts").select("*",{count:"exact",head:true}).eq("status","pending"),
  supabase.from("support_tickets").select("*",{count:"exact",head:true}),
  supabase.from("support_tickets").select("*",{count:"exact",head:true}).in("status",["open","in_progress","waiting_customer"]),
  supabase.from("service_listings").select("*",{count:"exact",head:true}),
  supabase.from("events").select("*",{count:"exact",head:true}),
  supabase.from("courses").select("*",{count:"exact",head:true})
 ]);
 return <main className="app-shell"><aside className="sidebar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link><Link href="/admin" className="selected">Admin Overview</Link><Link href="/admin/users">Users</Link><Link href="/admin/businesses">Ganacsiyo</Link><Link href="/admin/jobs">Shaqooyin</Link><Link href="/admin/tickets">Support Tickets</Link></nav></aside><section className="workspace"><p className="eyebrow">MAAMULKA GUUD</p><h1>Admin Dashboard</h1><p className="muted">Tirooyinkani waxay ka yimaadaan database-ka TAYO.</p><div className="stats-grid"><article className="stat"><span>Users</span><strong>{users??0}</strong></article><article className="stat"><span>Organizations</span><strong>{organizations??0}</strong></article><article className="stat"><span>Ganacsiyo sugaya</span><strong>{pendingOrganizations??0}</strong></article><article className="stat"><span>Job posts</span><strong>{jobs??0}</strong></article><article className="stat"><span>Shaqooyin sugaya</span><strong>{pendingJobs??0}</strong></article><article className="stat"><span>Support tickets</span><strong>{tickets??0}</strong></article><article className="stat"><span>Tickets furan</span><strong>{openTickets??0}</strong></article><article className="stat"><span>Adeegyada</span><strong>{services??0}</strong></article><article className="stat"><span>Dhacdooyin</span><strong>{events??0}</strong></article><article className="stat"><span>Koorsooyin</span><strong>{courses??0}</strong></article></div><div className="quick-grid"><Link className="quick-card" href="/admin/users"><b>Maamul users</b><span>Roles waxaa beddeli kara super admin</span></Link><Link className="quick-card" href="/admin/businesses"><b>Ansixi ganacsiyada</b><span>Hubi organizations</span></Link><Link className="quick-card" href="/admin/jobs"><b>Ansixi shaqooyinka</b><span>Hubi job posts</span></Link><Link className="quick-card" href="/admin/tickets"><b>Maamul tickets</b><span>Ka jawaab codsiyada</span></Link></div><p className="muted">Your platform roles: {roles.join(", ")}</p></section></main>;
}
