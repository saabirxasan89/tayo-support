import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireUser() {
  const supabase = await createClient();
  if (!supabase) redirect("/login?setup=required");
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/login");

  const [{ data: profile }, { data: roleRows }] = await Promise.all([
    supabase.from("profiles").select("id,full_name,phone,avatar_url,country_code,city,preferred_language").eq("id", user.id).maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", user.id),
  ]);
  const roles = (roleRows ?? []).map((row) => String(row.role));
  return { supabase, user, profile, roles, role: roles.includes("super_admin") ? "super_admin" : roles.includes("admin") ? "admin" : roles[0] ?? "customer" };
}

export async function requireAdmin() {
  const context = await requireUser();
  if (!context.roles.some((role) => role === "admin" || role === "super_admin")) redirect("/dashboard");
  return context;
}

export async function requireSuperAdmin() {
  const context = await requireUser();
  if (!context.roles.includes("super_admin")) redirect("/dashboard");
  return context;
}
