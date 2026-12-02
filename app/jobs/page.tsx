import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function JobsPage() {
  const supabase = await createClient();
  const { data } = supabase ? await supabase.from("jobs").select("id,title,description,city,employment_type,created_at").eq("status","approved").order("created_at",{ascending:false}).limit(50) : {data:[]};
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/businesses">Ganacsiyo</Link><Link href="/login">Gal</Link></nav></header><section className="public-content"><p className="eyebrow">CAREER OPPORTUNITIES</p><h1>Shaqooyinka la ansixiyey</h1><p className="muted">Codso shaqooyinka ay maamulku ansixiyeen.</p><div className="cards-grid">{data?.map(j=><article className="panel" key={j.id}><h2>{j.title}</h2><p className="muted">{j.city} · {j.employment_type}</p><p>{j.description}</p><form action="/jobs/apply" method="get"><input type="hidden" name="job" value={j.id}/><button className="button primary">Codso shaqadan</button></form></article>)}</div>{!data?.length&&<p className="empty">Weli shaqooyin la ansixiyey ma jiraan.</p>}<Link className="button secondary" href="/jobs/new">Shaqo cusub soo gudbi</Link></section></main>;
}
