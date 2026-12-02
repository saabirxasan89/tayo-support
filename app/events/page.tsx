import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function EventsPage() {
  const supabase = await createClient();
  const { data } = supabase ? await supabase.from("events").select("id,title,description,venue,city,starts_at,price").eq("status","approved").gte("starts_at",new Date().toISOString()).order("starts_at").limit(60) : {data:[]};
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/services">Adeegyo</Link><Link href="/courses">Koorsooyin</Link><Link href="/login">Gal</Link></nav></header><section className="public-content"><p className="eyebrow">EVENTS</p><h1>Dhacdooyinka</h1><div className="cards-grid">{data?.map(e=><article className="panel" key={e.id}><h2>{e.title}</h2><p className="muted">{e.city} · {e.venue||"Goob lama cayimin"}</p><p>{e.description}</p><p className="muted">{new Date(e.starts_at).toLocaleString("so-SO")} · {e.price===0?"Bilaash":`$ ${e.price}`}</p></article>)}</div>{!data?.length&&<p className="empty">Weli dhacdooyin la ansixiyey ma jiraan.</p>}<Link className="button primary" href="/events/new">Gudbi dhacdo</Link></section></main>;
}
