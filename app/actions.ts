"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type ActionState = { error?: string; success?: string };

export async function signUp(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const fullName = String(formData.get("fullName") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  if (!fullName || !email || password.length < 8) return { error: "Buuxi dhammaan meelaha. Password-ku ha ahaado ugu yaraan 8 xaraf." };
  const supabase = await createClient();
  if (!supabase) return { error: "Supabase wali lama dejin. Ku dar environment variables." };
  const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
  if (error) return { error: error.message };
  return { success: "Akoonka waa la sameeyay. Hubi email-kaaga si aad u xaqiijiso." };
}

export async function signIn(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  const supabase = await createClient();
  if (!supabase) return { error: "Supabase wali lama dejin." };
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email ama password khaldan." };
  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/");
}

export async function createSupportTicket(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const subject = String(formData.get("subject") || "").trim();
  const category = String(formData.get("category") || "general");
  const message = String(formData.get("message") || "").trim();
  if (subject.length < 4 || message.length < 10) return { error: "Cinwaanka iyo fariinta si sax ah u buuxi." };
  const supabase = await createClient();
  if (!supabase) return { error: "Adeegga database-ka wali lama xirin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Marka hore gal akoonkaaga." };
  const { error } = await supabase.from("support_tickets").insert({ user_id: user.id, subject, category, priority: "normal" }).select("id").single();
  if (error) return { error: "Codsiga lama kaydin. Hubi database migration-ka." };
  const { data: ticket } = await supabase.from("support_tickets").select("id").eq("user_id", user.id).eq("subject", subject).order("created_at", { ascending: false }).limit(1).maybeSingle();
  if (ticket) await supabase.from("ticket_messages").insert({ ticket_id: ticket.id, sender_id: user.id, message });
  revalidatePath("/dashboard");
  return { success: "Codsigaaga waa la gudbiyey." };
}

export async function createBusiness(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const name = String(formData.get("name") || "").trim();
  const category = String(formData.get("category") || "other");
  const description = String(formData.get("description") || "").trim();
  const city = String(formData.get("city") || "Muqdisho").trim();
  if (name.length < 2 || description.length < 10) return { error: "Geli magaca iyo faahfaahin ku filan." };
  const supabase = await createClient();
  if (!supabase) return { error: "Database-ka lama dejin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Marka hore gal akoonkaaga." };
  const { error } = await supabase.from("businesses").insert({ owner_id: user.id, name, category, description, city });
  if (error) return { error: "Ganacsiga lama diiwaangelin. Hubi xogta iyo database-ka." };
  revalidatePath("/dashboard");
  revalidatePath("/businesses");
  return { success: "Ganacsigaaga waa la diiwaangeliyey, wuxuuna sugayaa xaqiijin." };
}

export async function createJob(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const city = String(formData.get("city") || "Muqdisho").trim();
  const employmentType = String(formData.get("employmentType") || "full_time");
  if (title.length < 3 || description.length < 20) return { error: "Geli cinwaan iyo faahfaahin shaqo oo dhammaystiran." };
  const supabase = await createClient();
  if (!supabase) return { error: "Database-ka lama dejin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Marka hore gal akoonkaaga." };
  const { error } = await supabase.from("jobs").insert({ employer_id: user.id, title, description, city, employment_type: employmentType, status: "pending" });
  if (error) return { error: "Shaqada lama gudbin." };
  revalidatePath("/jobs");
  revalidatePath("/dashboard");
  return { success: "Shaqada waa la gudbiyey waxayna sugaysaa ansixin." };
}

export async function applyForJob(formData: FormData): Promise<ActionState> {
  const jobId = String(formData.get("jobId") || "");
  const coverLetter = String(formData.get("coverLetter") || "").trim();
  const supabase = await createClient();
  if (!supabase) return { error: "Database-ka lama dejin." };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Gal akoonkaaga si aad shaqo u codsato." };
  const { error } = await supabase.from("job_applications").insert({ job_id: jobId, applicant_id: user.id, cover_letter: coverLetter });
  if (error) return { error: "Codsiga lama gudbin. Waxaa suuragal ah inaad hore u codsatay." };
  revalidatePath("/dashboard");
  return { success: "Codsiga shaqada waa la gudbiyey." };
}
