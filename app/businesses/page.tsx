import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function BusinessesPage() {
  const supabase = await createClient();
  const { data } = supabase ? await supabase.from("businesses").select("id,name,category,description,city").eq("status","approved").order("created_at",{ascending:false}).limit(50) : {data:[]};
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/jobs">Shaqooyin</Link><Link href="/businesses">Ganacsiyo</Link><Link href="/login">Gal</Link></nav></header><section className="public-content"><p className="eyebrow">BUSINESS DIRECTORY</p><h1>Ganacsiyada la xaqiijiyey</h1><p className="muted">Kaliya ganacsiyada admin-ku ansixiyey ayaa halkan ka muuqda.</p><div className="cards-grid">{data?.map(b=><article className="panel" key={b.id}><h2>{b.name}</h2><p className="muted">{b.category} · {b.city}</p><p>{b.description}</p></article>)}</div>{!data?.length&&<p className="empty">Weli ganacsi la xaqiijiyey laguma darin.</p>}<Link className="button primary" href="/businesses/new">Diiwaangeli ganacsigaaga</Link></section></main>;
}
