import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { SupportTicketForm } from "@/app/components/forms";
export default async function SupportPage(){
 const {supabase,user}=await requireUser();
 const {data:tickets}=await supabase.from("support_tickets").select("id,subject,status,priority,created_at").eq("customer_id",user.id).order("created_at",{ascending:false}).limit(20);
 return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">CUSTOMER CARE</p><h1>Taageerada macaamiisha</h1><p className="muted">Gudbi su’aal ama cabasho. Waxaad sidoo kale ka arki kartaa jawaabaha codsiyadaadii hore.</p><SupportTicketForm/><div className="section-heading"><h2>Codsiyadaydii hore</h2></div>{tickets?.length?tickets.map(t=><Link className="quick-card" href={`/support/${t.id}`} key={t.id}><b>{t.subject}</b><span>{t.status} · {t.priority} · {new Date(t.created_at).toLocaleDateString("so-SO")}</span></Link>):<p className="empty">Weli ticket ma dirin.</p>}</section></main>;
}
