import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { changeUserRole, moderateRecord, replyToTicket } from "@/app/admin/actions";

const sections = {
 users:{title:"Users",table:"profiles",columns:["full_name","role","phone","city","created_at"]},
 businesses:{title:"Ganacsiyada",table:"organizations",columns:["name","category","city","verification_status","status","created_at"]},
 jobs:{title:"Shaqooyinka",table:"job_posts",columns:["title","location","employment_type","status","created_at"]},
 tickets:{title:"Support tickets",table:"support_tickets",columns:["subject","customer_id","channel","priority","status","created_at"]},
} as const;

export default async function AdminSectionPage({params}:{params:Promise<{section:string}>}) {
 const {section}=await params;
 if(!Object.prototype.hasOwnProperty.call(sections,section))notFound();
 const config=sections[section as keyof typeof sections];
 const {supabase,roles}=await requireAdmin();
 let rows:Record<string,unknown>[]=[];
 if(section==="users"){
  const [{data:profiles,error},{data:userRoles}]=await Promise.all([
   supabase.from("profiles").select("id,full_name,phone,city,created_at").order("created_at",{ascending:false}).limit(100),
   supabase.from("user_roles").select("user_id,role")
  ]);
  if(error)throw new Error("Users lama soo qaadi karin.");
  rows=(profiles??[]).map(p=>({...p,role:(userRoles??[]).filter(r=>r.user_id===p.id).map(r=>r.role).join(", ")||"customer"}));
 } else {
  const {data,error}=await supabase.from(config.table as "organizations"|"job_posts"|"support_tickets").select("*").order("created_at",{ascending:false}).limit(100);
  if(error)throw new Error("Xogta admin lama soo qaadi karin.");
  rows=(data??[]) as unknown as Record<string,unknown>[];
 }
 const isSuperAdmin=roles.includes("super_admin");
 return <main className="app-shell"><aside className="sidebar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link><Link href="/admin">Admin Overview</Link><Link href="/admin/users" className={section==="users"?"selected":""}>Users</Link><Link href="/admin/businesses" className={section==="businesses"?"selected":""}>Ganacsiyo</Link><Link href="/admin/jobs" className={section==="jobs"?"selected":""}>Shaqooyin</Link><Link href="/admin/tickets" className={section==="tickets"?"selected":""}>Tickets</Link></nav></aside><section className="workspace"><p className="eyebrow">ADMIN MANAGEMENT</p><h1>{config.title}</h1><p className="muted">{rows.length} records · Latest 100</p><div className="panel table-panel"><div className="admin-table"><table><thead><tr>{config.columns.map(col=><th key={col}>{col.replaceAll("_"," ")}</th>)}<th>Actions</th></tr></thead><tbody>{rows.map((row,index)=><tr key={String(row.id??index)}>{config.columns.map(col=><td key={col}>{String(row[col]??"—")}</td>)}<td>{section==="users"?isSuperAdmin?<form action={changeUserRole} className="inline-form"><input type="hidden" name="userId" value={String(row.id)}/><select name="role" defaultValue="customer"><option value="customer">customer</option><option value="job_seeker">job_seeker</option><option value="employer">employer</option><option value="provider">provider</option><option value="staff">staff</option><option value="manager">manager</option><option value="admin">admin</option><option value="super_admin">super_admin</option></select><button className="button primary">Add role</button></form>:<span className="muted">Role changes: super admin only</span>:section==="tickets"?<><form action={moderateRecord} className="inline-form"><input type="hidden" name="table" value="support_tickets"/><input type="hidden" name="id" value={String(row.id)}/><select name="status" defaultValue={String(row.status)}><option value="open">open</option><option value="in_progress">in_progress</option><option value="waiting_customer">waiting_customer</option><option value="resolved">resolved</option><option value="closed">closed</option></select><button className="button primary">Update</button></form><form action={replyToTicket} className="inline-form"><input type="hidden" name="ticketId" value={String(row.id)}/><input name="message" required minLength={2} placeholder="Jawaab u dir macaamilka"/><button className="button secondary">Reply</button></form></>:<div className="inline-form"><form action={moderateRecord}><input type="hidden" name="table" value={config.table}/><input type="hidden" name="id" value={String(row.id)}/><input type="hidden" name="status" value="published"/><button className="button primary">Publish</button></form><form action={moderateRecord}><input type="hidden" name="table" value={config.table}/><input type="hidden" name="id" value={String(row.id)}/><input type="hidden" name="status" value="rejected"/><button className="button secondary">Reject</button></form></div>}</td></tr>)}</tbody></table></div></div></section></main>;
}
