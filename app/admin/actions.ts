"use server";
import { revalidatePath } from "next/cache";
import { requireAdmin, requireSuperAdmin } from "@/lib/auth";

export async function moderateRecord(formData:FormData){
 const {supabase}=await requireAdmin(),table=String(formData.get("table")||""),id=String(formData.get("id")||""),status=String(formData.get("status")||"");
 if(!id)throw new Error("Missing record id");
 const allowed:Record<string,string[]>={organizations:["pending","published","rejected","archived"],job_posts:["pending","published","rejected","archived"],service_listings:["pending","published","rejected","archived"],events:["pending","published","rejected","archived"],courses:["pending","published","rejected","archived"],marketing_campaigns:["pending","published","rejected","archived"],support_tickets:["open","in_progress","waiting_customer","resolved","closed"],appointments:["requested","confirmed","completed","cancelled"],business_tasks:["todo","in_progress","done","cancelled"]};
 if(!allowed[table]?.includes(status))throw new Error("Unsupported moderation operation");
 const update=table==="organizations"?{status,verification_status:status==="published"?"verified":status==="rejected"?"rejected":"pending"}:{status};
 const {error}=await supabase.from(table as "organizations"|"job_posts"|"service_listings"|"events"|"courses"|"marketing_campaigns"|"support_tickets"|"appointments"|"business_tasks").update(update).eq("id",id);
 if(error)throw new Error("Moderation failed");
 for(const path of ["/admin","/admin/businesses","/admin/jobs","/admin/services","/admin/events","/admin/courses","/admin/campaigns","/admin/appointments","/admin/tasks","/admin/tickets","/businesses","/jobs","/services","/events","/courses"])revalidatePath(path);
}

export async function changeUserRole(formData:FormData){
 const {supabase}=await requireSuperAdmin();
 const userId=String(formData.get("userId")||""),role=String(formData.get("role")||"");
 const allowed=["customer","job_seeker","employer","provider","staff","manager","admin","super_admin"];
 if(!userId||!allowed.includes(role))throw new Error("Invalid role assignment");
 const {error}=await supabase.from("user_roles").upsert({user_id:userId,role},{onConflict:"user_id,role",ignoreDuplicates:true});
 if(error)throw new Error("Role assignment failed");
 revalidatePath("/admin/users");
}

export async function replyToTicket(formData:FormData){
 const {supabase,user}=await requireAdmin();
 const ticketId=String(formData.get("ticketId")||""),message=String(formData.get("message")||"").trim();
 if(!ticketId||message.length<2)throw new Error("Fariinta geli.");
 const {error}=await supabase.from("ticket_messages").insert({ticket_id:ticketId,sender_id:user.id,message});
 if(error)throw new Error("Fariinta lama dirin.");
 revalidatePath("/admin/tickets");
}
