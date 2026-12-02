import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { AdCampaignForm } from "@/app/components/module-forms";
export default async function NewAdPage(){
 const {supabase,user}=await requireUser();
 const {data}=await supabase.from("organizations").select("id,name").eq("owner_id",user.id).order("name");
 return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">MARKETING & ADS</p><h1>Gudbi xayeysiis</h1><p className="muted">Xayeysiisku wuxuu sugayaa ansixin. Miisaaniyadda halkan lagama jarayo; lacag-bixin lama xirin.</p>{data?.length?<AdCampaignForm businesses={data}/>:<p className="empty">Marka hore diiwaangeli ganacsi.</p>}</section></main>;
}
