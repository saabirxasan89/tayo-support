import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function ServicesPage() {
  const supabase = await createClient();
  const { data } = supabase ? await supabase.from("service_listings").select("id,title,category,description,city,price,currency").eq("status","approved").order("created_at",{ascending:false}).limit(60) : {data:[]};
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/jobs">Shaqooyin</Link><Link href="/events">Dhacdooyin</Link><Link href="/courses">Koorsooyin</Link><Link href="/login">Gal</Link></nav></header><section className="public-content"><p className="eyebrow">SERVICES MARKETPLACE</p><h1>Suuqa adeegyada</h1><p className="muted">Adeegyada ay maamulku ansixiyeen.</p><div className="cards-grid">{data?.map(s=><article className="panel" key={s.id}><h2>{s.title}</h2><p className="muted">{s.category} · {s.city}</p><p>{s.description}</p><strong>{s.price===null?"Qiime la xiriir":`${s.price} ${s.currency}`}</strong></article>)}</div>{!data?.length&&<p className="empty">Weli adeegyo la ansixiyey ma jiraan.</p>}<Link className="button primary" href="/services/new">Soo bandhig adeeg</Link></section></main>;
}
