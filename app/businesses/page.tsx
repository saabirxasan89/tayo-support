import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
export default async function BusinessesPage(){
 const sb=await createClient();
 const {data}=sb?await sb.from("organizations").select("id,name,category,description,city,verification_status").eq("status","published").order("created_at",{ascending:false}).limit(60):{data:[]};
 return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/jobs">Shaqooyin</Link><Link href="/services">Adeegyo</Link><Link href="/login">Gal</Link></nav></header><section className="public-content"><p className="eyebrow">BUSINESS DIRECTORY</p><h1>Ganacsiyada la xaqiijiyey</h1><p className="muted">Ganacsiyada la daabacay oo ku jira TAYO.</p><div className="cards-grid">{data?.map(b=><article className="panel" key={b.id}><h2>{b.name}</h2><p className="muted">{b.category||"Ganacsi"} · {b.city||"Soomaaliya"} · {b.verification_status}</p><p>{b.description}</p></article>)}</div>{!data?.length&&<p className="empty">Weli ganacsi la daabacay ma jiro.</p>}<Link className="button primary" href="/businesses/new">Diiwaangeli ganacsigaaga</Link></section></main>;
}
