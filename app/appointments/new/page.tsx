import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { AppointmentForm } from "@/app/components/module-forms";
export default async function NewAppointmentPage(){
 const {supabase}=await requireUser();
 const {data}=await supabase.from("service_listings").select("provider_id,title").eq("status","published").order("title");
 const providers=Array.from(new Map((data??[]).map(item=>[item.provider_id,{id:item.provider_id,label:item.title}])).values());
 return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link><Link href="/services">Adeegyada</Link></nav></header><section className="public-content narrow"><p className="eyebrow">APPOINTMENTS</p><h1>Codso ballan</h1><p className="muted">Dooro adeeg-bixiye leh adeeg la daabacay.</p>{providers.length?<AppointmentForm providers={providers}/>:<p className="empty">Weli ma jiraan adeeg-bixiyeyaal la daabacay.</p>}</section></main>;
}
