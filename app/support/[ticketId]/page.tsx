import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { TicketReplyForm } from "@/app/components/forms";
export default async function TicketDetailPage({params}:{params:Promise<{ticketId:string}>}){
 const {ticketId}=await params;const {supabase,user}=await requireUser();
 const {data:ticket}=await supabase.from("support_tickets").select("id,subject,status,priority,created_at").eq("id",ticketId).eq("customer_id",user.id).maybeSingle();
 if(!ticket)notFound();
 const {data:messages}=await supabase.from("ticket_messages").select("id,sender_id,message,created_at").eq("ticket_id",ticket.id).order("created_at");
 return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link><Link href="/support">Taageero</Link></nav></header><section className="public-content narrow"><p className="eyebrow">SUPPORT TICKET</p><h1>{ticket.subject}</h1><p className="muted">Status: {ticket.status} · Priority: {ticket.priority}</p><div className="panel">{messages?.map(m=><article className="ticket-message" key={m.id}><strong>{m.sender_id===user.id?"Adiga":"TAYO Support"}</strong><p>{m.message}</p><small>{new Date(m.created_at).toLocaleString("so-SO")}</small></article>)}</div>{ticket.status!=="closed"?<TicketReplyForm ticketId={ticket.id}/>:<p className="empty">Ticket-kan waa la xiray.</p>}</section></main>;
}
