import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { changeUserRole, moderateRecord, replyToTicket } from "@/app/admin/actions";

const sections = {
  users: { title: "Users", table: "profiles", columns: ["full_name","role","status","created_at"] },
  businesses: { title: "Ganacsiyada", table: "businesses", columns: ["name","category","city","status","created_at"] },
  jobs: { title: "Shaqooyinka", table: "jobs", columns: ["title","city","employment_type","status","created_at"] },
  tickets: { title: "Support tickets", table: "support_tickets", columns: ["subject","category","priority","status","created_at"] },
} as const;

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!(section in sections)) notFound();
  const config = sections[section as keyof typeof sections];
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from(config.table as "profiles" | "businesses" | "jobs" | "support_tickets").select("*").order("created_at", { ascending: false }).limit(100);
  if (error) throw new Error("Xogta admin lama soo qaadi karin.");
  const rows = (data ?? []) as unknown as Record<string, unknown>[];
  return <main className="app-shell"><aside className="sidebar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link><Link href="/admin">Admin Overview</Link><Link href="/admin/users" className={section==="users"?"selected":""}>Users</Link><Link href="/admin/businesses" className={section==="businesses"?"selected":""}>Ganacsiyo</Link><Link href="/admin/jobs" className={section==="jobs"?"selected":""}>Shaqooyin</Link><Link href="/admin/tickets" className={section==="tickets"?"selected":""}>Tickets</Link></nav></aside><section className="workspace"><p className="eyebrow">ADMIN MANAGEMENT</p><h1>{config.title}</h1><p className="muted">{rows.length} records · Latest 100</p><div className="panel table-panel"><div className="admin-table"><table><thead><tr>{config.columns.map(col=><th key={col}>{col.replaceAll("_"," ")}</th>)}<th>Actions</th></tr></thead><tbody>{rows.map((row,index)=><tr key={String(row.id??index)}>{config.columns.map(col=><td key={col}>{String(row[col]??"—")}</td>)}<td>{section==="users"?<form action={changeUserRole} className="inline-form"><input type="hidden" name="userId" value={String(row.id)}/><select name="role" defaultValue={String(row.role)}><option value="user">user</option><option value="business_owner">business_owner</option><option value="employer">employer</option><option value="support_agent">support_agent</option><option value="manager">manager</option><option value="admin">admin</option></select><select name="status" defaultValue={String(row.status)}><option value="active">active</option><option value="suspended">suspended</option></select><button className="button primary">Save</button></form>:section==="tickets"?<form action={moderateRecord} className="inline-form"><input type="hidden" name="table" value="support_tickets"/><input type="hidden" name="id" value={String(row.id)}/><select name="status" defaultValue={String(row.status)}><option value="open">open</option><option value="in_progress">in_progress</option><option value="waiting_user">waiting_user</option><option value="resolved">resolved</option><option value="closed">closed</option></select><button className="button primary">Update</button></form><form action={replyToTicket} className="inline-form"><input type="hidden" name="ticketId" value={String(row.id)}/><input name="message" required minLength={2} placeholder="Jawaab u dir macaamilka"/><button className="button secondary">Reply</button></form>:<div className="inline-form"><form action={moderateRecord}><input type="hidden" name="table" value={config.table}/><input type="hidden" name="id" value={String(row.id)}/><input type="hidden" name="status" value="approved"/><button className="button primary">Approve</button></form><form action={moderateRecord}><input type="hidden" name="table" value={config.table}/><input type="hidden" name="id" value={String(row.id)}/><input type="hidden" name="status" value="rejected"/><button className="button secondary">Reject</button></form></div>}</td></tr>)}</tbody></table></div></div></section></main>;
}
