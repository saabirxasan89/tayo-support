import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { EventBookingForm } from "@/app/components/forms";
export default async function EventsPage(){
 const sb=await createClient();
 const {data}=sb?await sb.from("events").select("id,title,description,venue,city,starts_at,ticket_price,currency").eq("status","published").gte("starts_at",new Date().toISOString()).order("starts_at").limit(60):{data:[]};
 return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/services">Adeegyo</Link><Link href="/courses">Koorsooyin</Link><Link href="/login">Gal</Link></nav></header><section className="public-content"><p className="eyebrow">EVENTS</p><h1>Dhacdooyinka</h1><div className="cards-grid">{data?.map(e=><article className="panel" key={e.id}><h2>{e.title}</h2><p className="muted">{e.city||"Muqdisho"} · {e.venue||"Goob lama cayimin"}</p><p>{e.description}</p><p className="muted">{new Date(e.starts_at).toLocaleString("so-SO")} · {e.ticket_price===0?"Bilaash":`$ ${e.ticket_price} ${e.currency}`}</p><EventBookingForm eventId={e.id} price={Number(e.ticket_price||0)}/></article>)}</div>{!data?.length&&<p className="empty">Weli dhacdooyin la daabacay ma jiraan.</p>}<Link className="button primary" href="/events/new">Gudbi dhacdo</Link></section></main>;
}
