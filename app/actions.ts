"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export type ActionState={error?:string;success?:string};
export async function signUp(_p:ActionState,fd:FormData):Promise<ActionState>{const fullName=String(fd.get("fullName")||"").trim(),email=String(fd.get("email")||"").trim().toLowerCase(),password=String(fd.get("password")||"");if(!fullName||!email||password.length<8)return{error:"Buuxi dhammaan meelaha. Password-ku ugu yaraan 8 xaraf."};const sb=await createClient();if(!sb)return{error:"Supabase wali lama dejin."};const {error}=await sb.auth.signUp({email,password,options:{data:{full_name:fullName},emailRedirectTo:process.env.NEXT_PUBLIC_SITE_URL?process.env.NEXT_PUBLIC_SITE_URL+"/auth/callback":undefined}});return error?{error:error.message}:{success:"Akoonka waa la sameeyay. Hubi email-kaaga si aad u xaqiijiso."};}
export async function signIn(_p:ActionState,fd:FormData):Promise<ActionState>{const sb=await createClient();if(!sb)return{error:"Supabase wali lama dejin."};const {error}=await sb.auth.signInWithPassword({email:String(fd.get("email")||"").trim().toLowerCase(),password:String(fd.get("password")||"")});if(error)return{error:"Email ama password khaldan."};redirect("/dashboard");}
export async function signOut(){const sb=await createClient();if(sb)await sb.auth.signOut();redirect("/");}
export async function createSupportTicket(_p:ActionState,fd:FormData):Promise<ActionState>{const subject=String(fd.get("subject")||"").trim(),category=String(fd.get("category")||"general"),message=String(fd.get("message")||"").trim();if(subject.length<4||message.length<10)return{error:"Cinwaanka iyo fariinta si sax ah u buuxi."};const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};const {data:ticket,error}=await sb.from("support_tickets").insert({user_id:user.id,subject,category,priority:"normal"}).select("id").single();if(error||!ticket)return{error:"Codsiga lama kaydin."};const {error:msgError}=await sb.from("ticket_messages").insert({ticket_id:ticket.id,sender_id:user.id,message});if(msgError)return{error:"Ticket-ka waa la furay balse fariinta lama kaydin."};revalidatePath("/dashboard");return{success:"Codsigaaga waa la gudbiyey."};}
export async function createBusiness(_p:ActionState,fd:FormData):Promise<ActionState>{const name=String(fd.get("name")||"").trim(),category=String(fd.get("category")||"other"),description=String(fd.get("description")||"").trim(),city=String(fd.get("city")||"Muqdisho").trim();if(name.length<2||description.length<10)return{error:"Geli magaca iyo faahfaahin ku filan."};const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};const {error}=await sb.from("businesses").insert({owner_id:user.id,name,category,description,city});if(error)return{error:"Ganacsiga lama diiwaangelin."};revalidatePath("/dashboard");revalidatePath("/businesses");return{success:"Ganacsiga waa la diiwaangeliyey, wuxuuna sugayaa xaqiijin."};}
export async function createJob(_p:ActionState,fd:FormData):Promise<ActionState>{const title=String(fd.get("title")||"").trim(),description=String(fd.get("description")||"").trim(),city=String(fd.get("city")||"Muqdisho").trim(),employmentType=String(fd.get("employmentType")||"full_time");if(title.length<3||description.length<20)return{error:"Geli cinwaan iyo faahfaahin shaqo oo dhammaystiran."};const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};const {error}=await sb.from("jobs").insert({employer_id:user.id,title,description,city,employment_type:employmentType,status:"pending"});if(error)return{error:"Shaqada lama gudbin."};revalidatePath("/jobs");revalidatePath("/dashboard");return{success:"Shaqada waa la gudbiyey, waxay sugaysaa ansixin."};}
export async function applyForJob(_prev:ActionState,fd:FormData):Promise<ActionState>{const jobId=String(fd.get("jobId")||""),coverLetter=String(fd.get("coverLetter")||"").trim();if(!jobId)return{error:"Shaqada lama aqoonsan."};const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Gal akoonkaaga si aad shaqo u codsato."};const {error}=await sb.from("job_applications").insert({job_id:jobId,applicant_id:user.id,cover_letter:coverLetter});if(error)return{error:"Codsiga lama gudbin. Waxaa suuragal ah inaad hore u codsatay."};revalidatePath("/dashboard");return{success:"Codsiga shaqada waa la gudbiyey."};}


export async function createServiceListing(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const title = String(formData.get("title") || "").trim();
  const category = String(formData.get("category") || "other");
  const description = String(formData.get("description") || "").trim();
  const city = String(formData.get("city") || "Muqdisho").trim();
  const rawPrice = String(formData.get("price") || "").trim();
  const price = rawPrice ? Number(rawPrice) : null;
  if (title.length < 3 || description.length < 15 || (price !== null && (!Number.isFinite(price) || price < 0))) return { error: "Hubi cinwaanka, faahfaahinta iyo qiimaha." };
  const supabase = await createClient();
  if (!supabase) return { error: "Database-ka lama dejin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Marka hore gal akoonkaaga." };
  const { error } = await supabase.from("service_listings").insert({ provider_id: user.id, title, category, description, city, price, status: "pending" });
  if (error) return { error: "Adeegga lama diiwaangelin." };
  revalidatePath("/services");
  return { success: "Adeegga waa la gudbiyey, wuxuuna sugayaa ansixin." };
}

export async function createEvent(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const city = String(formData.get("city") || "Muqdisho").trim();
  const venue = String(formData.get("venue") || "").trim();
  const startsAt = String(formData.get("startsAt") || "");
  const price = Number(formData.get("price") || 0);
  if (title.length < 3 || description.length < 15 || !startsAt || !Number.isFinite(price) || price < 0) return { error: "Hubi xogta munaasabadda." };
  const supabase = await createClient();
  if (!supabase) return { error: "Database-ka lama dejin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Marka hore gal akoonkaaga." };
  const { error } = await supabase.from("events").insert({ organizer_id: user.id, title, description, city, venue, starts_at: new Date(startsAt).toISOString(), price, status: "pending" });
  if (error) return { error: "Munaasabadda lama diiwaangelin." };
  revalidatePath("/events");
  return { success: "Munaasabadda waa la gudbiyey, waxay sugaysaa ansixin." };
}

export async function createCourse(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const price = Number(formData.get("price") || 0);
  if (title.length < 3 || description.length < 15 || !Number.isFinite(price) || price < 0) return { error: "Hubi magaca koorsada, faahfaahinta iyo qiimaha." };
  const supabase = await createClient();
  if (!supabase) return { error: "Database-ka lama dejin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Marka hore gal akoonkaaga." };
  const { error } = await supabase.from("courses").insert({ instructor_id: user.id, title, description, price, status: "pending" });
  if (error) return { error: "Koorsada lama diiwaangelin." };
  revalidatePath("/courses");
  return { success: "Koorsada waa la gudbiyey, waxay sugaysaa ansixin." };
}

export async function createAppointment(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const providerId = String(formData.get("providerId") || "");
  const title = String(formData.get("title") || "").trim();
  const notes = String(formData.get("notes") || "").trim();
  const startsAt = String(formData.get("startsAt") || "");
  if (!providerId || !title || !startsAt) return { error: "Buuxi aqoonsiga adeeg-bixiyaha, cinwaanka iyo waqtiga." };
  const supabase = await createClient();
  if (!supabase) return { error: "Database-ka lama dejin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Marka hore gal akoonkaaga." };
  const { error } = await supabase.from("appointments").insert({ customer_id: user.id, provider_id: providerId, title, notes, starts_at: new Date(startsAt).toISOString(), status: "requested" });
  if (error) return { error: "Ballanta lama codsan. Hubi aqoonsiga adeeg-bixiyaha." };
  revalidatePath("/dashboard");
  return { success: "Codsiga ballanta waa la diray." };
}

export async function createBusinessTask(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const businessId = String(formData.get("businessId") || "");
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const dueAt = String(formData.get("dueAt") || "");
  if (!businessId || title.length < 3) return { error: "Dooro ganacsi oo geli magaca hawsha." };
  const supabase = await createClient();
  if (!supabase) return { error: "Database-ka lama dejin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Marka hore gal akoonkaaga." };
  const { error } = await supabase.from("business_tasks").insert({ business_id: businessId, created_by: user.id, title, description, due_at: dueAt ? new Date(dueAt).toISOString() : null });
  if (error) return { error: "Hawsha lama kaydin. Hubi in ganacsigu adiga kuu diiwaangashan yahay." };
  revalidatePath("/dashboard");
  return { success: "Hawsha ganacsiga waa la kaydiyey." };
}

export async function createAdCampaign(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const businessId = String(formData.get("businessId") || "").trim() || null;
  const budget = Number(formData.get("budget") || 0);
  if (title.length < 3 || content.length < 10 || !Number.isFinite(budget) || budget < 0) return { error: "Hubi cinwaanka, xayeysiiska iyo miisaaniyadda." };
  const supabase = await createClient();
  if (!supabase) return { error: "Database-ka lama dejin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Marka hore gal akoonkaaga." };
  const { error } = await supabase.from("ad_campaigns").insert({ owner_id: user.id, business_id: businessId, title, content, budget, status: "pending" });
  if (error) return { error: "Xayeysiiska lama gudbin. Hubi in ganacsiga aad dooratay adiga kuu diiwaangashan yahay." };
  revalidatePath("/dashboard");
  return { success: "Xayeysiiska waa la gudbiyey, wuxuuna sugayaa ansixin." };
}
