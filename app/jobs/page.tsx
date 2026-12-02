import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
export default async function JobsPage(){
 const sb=await createClient();
 const {data}=sb?await sb.from("job_posts").select("id,title,description,location,employment_type,created_at").eq("status","published").order("created_at",{ascending:false}).limit(60):{data:[]};
 return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/businesses">Ganacsiyo</Link><Link href="/services">Adeegyo</Link><Link href="/login">Gal</Link></nav></header><section className="public-content"><p className="eyebrow">CAREER OPPORTUNITIES</p><h1>Shaqooyinka la daabacay</h1><p className="muted">Codso fursadaha shaqo ee TAYO lagu daabacay.</p><div className="cards-grid">{data?.map(j=><article className="panel" key={j.id}><h2>{j.title}</h2><p className="muted">{j.location||"Soomaaliya"} · {j.employment_type||"Nooc lama sheegin"}</p><p>{j.description}</p><Link className="button primary" href={`/jobs/apply?job=${j.id}`}>Codso shaqadan</Link></article>)}</div>{!data?.length&&<p className="empty">Weli shaqooyin la daabacay ma jiraan.</p>}<Link className="button secondary" href="/jobs/new">Shaqo cusub soo gudbi</Link></section></main>;
}
