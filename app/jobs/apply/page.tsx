import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { applyForJob } from "@/app/actions";

export default async function ApplyJobPage({ searchParams }: { searchParams: Promise<{ job?: string }> }) {
  const { job } = await searchParams;
  if (!job) return <main className="public-content"><h1>Shaqo lama dooran</h1><Link href="/jobs">Ku noqo shaqooyinka</Link></main>;
  const { supabase } = await requireUser();
  const { data: listing } = await supabase.from("jobs").select("id,title,description,city").eq("id",job).eq("status","approved").maybeSingle();
  if (!listing) return <main className="public-content"><h1>Shaqadan lama heli karo</h1><Link href="/jobs">Ku noqo shaqooyinka</Link></main>;
  return <main className="public-page"><header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/dashboard">Dashboard</Link></nav></header><section className="public-content narrow"><p className="eyebrow">JOB APPLICATION</p><h1>{listing.title}</h1><p className="muted">{listing.city}</p><p>{listing.description}</p><form action={applyForJob} className="form-card"><input type="hidden" name="jobId" value={listing.id}/><label>Warqadda codsiga<textarea name="coverLetter" rows={6} placeholder="Sharax sababta aad ugu habboon tahay shaqadan..."/></label><button className="button primary">Gudbi codsiga</button></form></section></main>;
}
