"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export async function moderateRecord(formData: FormData) {
  const { supabase } = await requireAdmin();
  const table = String(formData.get("table") || "");
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "");
  if (!id) throw new Error("Missing record id");
  const { error } = await supabase.rpc("admin_moderate_record", {
    p_table: table,
    p_id: id,
    p_status: status,
  });
  if (error) throw new Error("Moderation failed");
  revalidatePath("/admin");
  revalidatePath("/admin/businesses");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/tickets");
  revalidatePath("/businesses");
  revalidatePath("/jobs");
}

export async function changeUserRole(formData: FormData) {
  const { supabase } = await requireAdmin();
  const userId = String(formData.get("userId") || "");
  const role = String(formData.get("role") || "user");
  const status = String(formData.get("status") || "active");
  if (!userId) throw new Error("Missing user id");
  const { error } = await supabase.rpc("admin_set_profile_role", {
    p_user_id: userId,
    p_role: role,
    p_status: status,
  });
  if (error) throw new Error("Role update failed");
  revalidatePath("/admin/users");
}

export async function replyToTicket(formData: FormData) {
  const { supabase, user } = await requireAdmin();
  const ticketId = String(formData.get("ticketId") || "");
  const message = String(formData.get("message") || "").trim();
  if (!ticketId || message.length < 2) throw new Error("Fariinta geli.");
  const { error } = await supabase.from("ticket_messages").insert({
    ticket_id: ticketId,
    sender_id: user.id,
    message,
  });
  if (error) throw new Error("Fariinta lama dirin.");
  revalidatePath("/admin/tickets");
}
