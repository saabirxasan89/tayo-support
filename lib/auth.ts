import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireUser() {
  const supabase = await createClient();
  if (!supabase) redirect("/login?setup=required");
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: profile } = await supabase.from("profiles").select("id,full_name,role,status").eq("id", user.id).single();
  if (profile?.status === "suspended") redirect("/login?error=suspended");
  return { supabase, user, profile };
}

export async function requireAdmin() {
  const context = await requireUser();
  if (context.profile?.role !== "admin") redirect("/dashboard");
  return context;
}
