import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { CourseEnrollmentForm } from "@/app/components/forms";
export default async function CoursesPage(){
 const sb=await createClient();
 const {data}=sb?await sb.from("courses").select("id,title,description,price,currency").eq("status","published").order("created_at",{ascending:false}).limit(60):{data:[]};
 return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/services">Adeegyo</Link><Link href="/events">Dhacdooyin</Link><Link href="/login">Gal</Link></nav></header><section className="public-content"><p className="eyebrow">TRAINING & COURSES</p><h1>Tababar iyo koorsooyin</h1><div className="cards-grid">{data?.map(c=><article className="panel" key={c.id}><h2>{c.title}</h2><p>{c.description}</p><strong>{c.price===0?"Bilaash":`$ ${c.price} ${c.currency}`}</strong><CourseEnrollmentForm courseId={c.id}/></article>)}</div>{!data?.length&&<p className="empty">Weli koorsooyin la daabacay ma jiraan.</p>}<Link className="button primary" href="/courses/new">Soo gudbi koorso</Link></section></main>;
}
