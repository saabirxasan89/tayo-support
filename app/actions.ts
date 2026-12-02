"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export type ActionState={error?:string;success?:string};

export async function signUp(_p:ActionState,fd:FormData):Promise<ActionState>{
 const fullName=String(fd.get("fullName")||"").trim(),email=String(fd.get("email")||"").trim().toLowerCase(),password=String(fd.get("password")||"");
 if(fullName.length<2||!email||password.length<8)return{error:"Buuxi dhammaan meelaha. Password-ku ugu yaraan 8 xaraf."};
 const sb=await createClient();if(!sb)return{error:"Supabase wali lama dejin."};
 const {error}=await sb.auth.signUp({email,password,options:{data:{full_name:fullName},emailRedirectTo:process.env.NEXT_PUBLIC_SITE_URL?process.env.NEXT_PUBLIC_SITE_URL+"/auth/callback":undefined}});
 return error?{error:error.message}:{success:"Akoonka waa la sameeyay. Hubi email-kaaga si aad u xaqiijiso."};
}
export async function signIn(_p:ActionState,fd:FormData):Promise<ActionState>{
 const sb=await createClient();if(!sb)return{error:"Supabase wali lama dejin."};
 const {error}=await sb.auth.signInWithPassword({email:String(fd.get("email")||"").trim().toLowerCase(),password:String(fd.get("password")||"")});
 if(error)return{error:"Email ama password khaldan."};redirect("/dashboard");
}
export async function signOut(){const sb=await createClient();if(sb)await sb.auth.signOut();redirect("/");}

export async function createSupportTicket(_p:ActionState,fd:FormData):Promise<ActionState>{
 const subject=String(fd.get("subject")||"").trim(),message=String(fd.get("message")||"").trim(),channel=String(fd.get("channel")||"in_app");
 if(subject.length<4||message.length<10)return{error:"Cinwaanka iyo fariinta si sax ah u buuxi."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};
 if(!["in_app","phone","whatsapp","email","social","live_chat"].includes(channel))return{error:"Habka xiriirka ma saxna."};
 const {data:ticket,error}=await sb.from("support_tickets").insert({customer_id:user.id,subject,channel,priority:"normal"}).select("id").single();
 if(error||!ticket)return{error:"Codsiga lama kaydin."};
 const {error:msgError}=await sb.from("ticket_messages").insert({ticket_id:ticket.id,sender_id:user.id,message});
 if(msgError)return{error:"Ticket-ka waa la furay balse fariinta lama kaydin."};
 revalidatePath("/dashboard");return{success:"Codsigaaga waa la gudbiyey."};
}

export async function createBusiness(_p:ActionState,fd:FormData):Promise<ActionState>{
 const name=String(fd.get("name")||"").trim(),category=String(fd.get("category")||"other"),description=String(fd.get("description")||"").trim(),city=String(fd.get("city")||"Muqdisho").trim();
 if(name.length<2||description.length<10)return{error:"Geli magaca iyo faahfaahin ku filan."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};
 const {error}=await sb.from("organizations").insert({owner_id:user.id,name,category,description,country_code:"SO",city,status:"pending",verification_status:"pending"});
 if(error)return{error:"Ganacsiga lama diiwaangelin."};
 revalidatePath("/dashboard");revalidatePath("/businesses");return{success:"Ganacsiga waa la diiwaangeliyey, wuxuuna sugayaa xaqiijin."};
}

export async function createJob(_p:ActionState,fd:FormData):Promise<ActionState>{
 const title=String(fd.get("title")||"").trim(),description=String(fd.get("description")||"").trim(),city=String(fd.get("city")||"Muqdisho").trim(),employmentType=String(fd.get("employmentType")||"full_time");
 if(title.length<3||description.length<20)return{error:"Geli cinwaan iyo faahfaahin shaqo oo dhammaystiran."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};
 const {error}=await sb.from("job_posts").insert({created_by:user.id,title,description,location:city,employment_type:employmentType,status:"pending"});
 if(error)return{error:"Shaqada lama gudbin."};
 revalidatePath("/jobs");revalidatePath("/dashboard");return{success:"Shaqada waa la gudbiyey, waxay sugaysaa ansixin."};
}

export async function applyForJob(_p:ActionState,fd:FormData):Promise<ActionState>{
 const jobId=String(fd.get("jobId")||""),coverLetter=String(fd.get("coverLetter")||"").trim();if(!jobId)return{error:"Shaqada lama aqoonsan."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Gal akoonkaaga si aad shaqo u codsato."};
 const {data:job}=await sb.from("job_posts").select("id,created_by").eq("id",jobId).eq("status","published").maybeSingle();if(!job)return{error:"Shaqadan hadda lama heli karo."};if(job.created_by===user.id)return{error:"Shaqada aad adigu daabacday ma codsan kartid."};
 const {error}=await sb.from("job_applications").insert({job_id:jobId,applicant_id:user.id,cover_letter:coverLetter});
 if(error)return{error:"Codsiga lama gudbin. Waxaa suuragal ah inaad hore u codsatay."};
 revalidatePath("/dashboard");return{success:"Codsiga shaqada waa la gudbiyey."};
}

export async function createServiceListing(_p:ActionState,fd:FormData):Promise<ActionState>{
 const title=String(fd.get("title")||"").trim(),category=String(fd.get("category")||"other"),description=String(fd.get("description")||"").trim(),city=String(fd.get("city")||"Muqdisho").trim(),raw=String(fd.get("price")||"").trim(),price=raw?Number(raw):null;
 if(title.length<3||description.length<15||(price!==null&&(!Number.isFinite(price)||price<0)))return{error:"Hubi cinwaanka, faahfaahinta iyo qiimaha."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};
 const {error}=await sb.from("service_listings").insert({provider_id:user.id,title,category,description,location:city,price,status:"pending"});
 if(error)return{error:"Adeegga lama diiwaangelin."};revalidatePath("/services");return{success:"Adeegga waa la gudbiyey, wuxuuna sugayaa ansixin."};
}

export async function createEvent(_p:ActionState,fd:FormData):Promise<ActionState>{
 const title=String(fd.get("title")||"").trim(),description=String(fd.get("description")||"").trim(),venue=String(fd.get("venue")||"").trim(),city=String(fd.get("city")||"Muqdisho").trim(),startsAt=String(fd.get("startsAt")||""),price=Number(fd.get("price")||0);
 const eventDate=new Date(startsAt);
 if(title.length<3||description.length<15||!startsAt||Number.isNaN(eventDate.getTime())||eventDate.getTime()<=Date.now()||!Number.isFinite(price)||price<0)return{error:"Hubi xogta munaasabadda iyo waqtiga mustaqbalka."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};
 const {error}=await sb.from("events").insert({created_by:user.id,title,description,venue,city,starts_at:eventDate.toISOString(),ticket_price:price,status:"pending"});
 if(error)return{error:"Munaasabadda lama diiwaangelin."};revalidatePath("/events");return{success:"Munaasabadda waa la gudbiyey, waxay sugaysaa ansixin."};
}

export async function createCourse(_p:ActionState,fd:FormData):Promise<ActionState>{
 const title=String(fd.get("title")||"").trim(),description=String(fd.get("description")||"").trim(),price=Number(fd.get("price")||0);
 if(title.length<3||description.length<15||!Number.isFinite(price)||price<0)return{error:"Hubi magaca koorsada, faahfaahinta iyo qiimaha."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};
 const {error}=await sb.from("courses").insert({instructor_id:user.id,title,description,price,status:"pending"});
 if(error)return{error:"Koorsada lama diiwaangelin."};revalidatePath("/courses");return{success:"Koorsada waa la gudbiyey, waxay sugaysaa ansixin."};
}

export async function createAppointment(_p:ActionState,fd:FormData):Promise<ActionState>{
 const providerId=String(fd.get("providerId")||"").trim(),title=String(fd.get("title")||"").trim(),notes=String(fd.get("notes")||"").trim(),startsAt=String(fd.get("startsAt")||"");
 if(!providerId||!title||!startsAt)return{error:"Buuxi adeeg-bixiyaha, cinwaanka iyo waqtiga."};
 const date=new Date(startsAt);if(Number.isNaN(date.getTime())||date.getTime()<=Date.now())return{error:"Dooro waqti mustaqbalka ah."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};if(providerId===user.id)return{error:"Adigu naftaada ballan uma qabsan kartid."};
 const {error}=await sb.from("appointments").insert({customer_id:user.id,provider_id:providerId,title,details:notes,starts_at:date.toISOString(),status:"requested"});
 if(error)return{error:"Ballanta lama codsan. Hubi aqoonsiga adeeg-bixiyaha."};revalidatePath("/dashboard");return{success:"Codsiga ballanta waa la diray."};
}

export async function createBusinessTask(_p:ActionState,fd:FormData):Promise<ActionState>{
 const organizationId=String(fd.get("businessId")||""),title=String(fd.get("title")||"").trim(),description=String(fd.get("description")||"").trim(),dueAt=String(fd.get("dueAt")||"");
 const dueDate=dueAt?new Date(dueAt):null;
 if(!organizationId||title.length<3||(dueDate&&Number.isNaN(dueDate.getTime())))return{error:"Dooro ganacsi oo geli magaca iyo taariikh sax ah."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};
 const {error}=await sb.from("business_tasks").insert({organization_id:organizationId,created_by:user.id,title,description,due_at:dueDate?dueDate.toISOString():null});
 if(error)return{error:"Hawsha lama kaydin. Hubi in ganacsigu adiga kuu diiwaangashan yahay."};revalidatePath("/dashboard");return{success:"Hawsha ganacsiga waa la kaydiyey."};
}

export async function createAdCampaign(_p:ActionState,fd:FormData):Promise<ActionState>{
 const organizationId=String(fd.get("businessId")||""),title=String(fd.get("title")||"").trim(),content=String(fd.get("content")||"").trim(),budget=Number(fd.get("budget")||0);
 if(!organizationId||title.length<3||content.length<10||!Number.isFinite(budget)||budget<0)return{error:"Dooro ganacsi oo hubi cinwaanka, qoraalka iyo miisaaniyadda."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};
 const {error}=await sb.from("marketing_campaigns").insert({organization_id:organizationId,created_by:user.id,title,content,channel:"web",budget,status:"pending"});
 if(error)return{error:"Xayeysiiska lama gudbin. Hubi in ganacsiga aad dooratay adiga kuu diiwaangashan yahay."};revalidatePath("/dashboard");return{success:"Xayeysiiska waa la gudbiyey, wuxuuna sugayaa ansixin."};
}

export async function bookEvent(_p:ActionState,fd:FormData):Promise<ActionState>{
 const eventId=String(fd.get("eventId")||"");const quantity=Math.max(1,Math.min(10,Number(fd.get("quantity")||1)));
 if(!eventId||!Number.isInteger(quantity))return{error:"Xogta diiwaangelintu ma saxna."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Gal akoonkaaga si aad boos u qabsato."};
 const {data:event}=await sb.from("events").select("id,ticket_price").eq("id",eventId).eq("status","published").maybeSingle();if(!event)return{error:"Dhacdadan hadda lama heli karo."};
 const {data:existing}=await sb.from("event_bookings").select("id").eq("event_id",eventId).eq("customer_id",user.id).limit(1);if(existing?.length)return{error:"Hore ayaad boos uga qabsatay dhacdadan."};
 const {error}=await sb.from("event_bookings").insert({event_id:eventId,customer_id:user.id,quantity,total_amount:Number(event.ticket_price||0)*quantity,payment_status:"unpaid",booking_status:"pending"});
 if(error)return{error:"Booska lama qabsan. Waxaa laga yaabaa inaad hore isu diiwaangelisay."};revalidatePath("/dashboard");return{success:"Booska waa la qabsaday. Xaaladda lacag-bixintu waa unpaid."};
}
export async function enrollCourse(_p:ActionState,fd:FormData):Promise<ActionState>{
 const courseId=String(fd.get("courseId")||"");if(!courseId)return{error:"Koorsada lama aqoonsan."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Gal akoonkaaga si aad koorso u qaadato."};
 const {data:course}=await sb.from("courses").select("id,price").eq("id",courseId).eq("status","published").maybeSingle();if(!course)return{error:"Koorsadan hadda lama heli karo."};if(Number(course.price)>0)return{error:"Koorsooyinka lacagta leh wali lacag-bixintooda lama hawlgelin. Iska diiwaangeli koorso bilaash ah."};
 const {data:existing}=await sb.from("course_enrollments").select("id").eq("course_id",courseId).eq("student_id",user.id).limit(1);if(existing?.length)return{error:"Hore ayaad iskaga diiwaangelisay koorsadan."};
 const {error}=await sb.from("course_enrollments").insert({course_id:courseId,student_id:user.id});
 if(error)return{error:"Diiwaangelinta koorsada way fashilantay ama horay ayaad isu diiwaangelisay."};revalidatePath("/dashboard");return{success:"Waxaad iska diiwaangelisay koorsada."};
}

export async function requestPasswordReset(_p:ActionState,fd:FormData):Promise<ActionState>{
 const email=String(fd.get("email")||"").trim().toLowerCase();if(!email)return{error:"Geli email-kaaga."};
 const sb=await createClient();if(!sb)return{error:"Supabase wali lama dejin."};
 await sb.auth.resetPasswordForEmail(email,{redirectTo:(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000")+"/auth/callback?next=/reset-password"});
 return{success:"Haddii email-ku sax yahay, link dib-u-dejin ah ayaa loo diray."};
}
export async function updatePassword(_p:ActionState,fd:FormData):Promise<ActionState>{
 const password=String(fd.get("password")||"");if(password.length<8)return{error:"Password-ku ugu yaraan 8 xaraf ha ahaado."};
 const sb=await createClient();if(!sb)return{error:"Supabase wali lama dejin."};
 const {error}=await sb.auth.updateUser({password});if(error)return{error:"Password-ka lama cusboonaysiin. Fur link-ga email-ka mar kale."};
 return{success:"Password-ka waa la cusboonaysiiyey. Hadda waad geli kartaa."};
}

export async function replyToOwnTicket(_p:ActionState,fd:FormData):Promise<ActionState>{
 const ticketId=String(fd.get("ticketId")||""),message=String(fd.get("message")||"").trim();if(!ticketId||message.length<2)return{error:"Fariinta geli."};
 const sb=await createClient();if(!sb)return{error:"Database-ka lama dejin."};const {data:{user}}=await sb.auth.getUser();if(!user)return{error:"Marka hore gal akoonkaaga."};
 const {data:ticket}=await sb.from("support_tickets").select("id,status").eq("id",ticketId).eq("customer_id",user.id).maybeSingle();if(!ticket)return{error:"Ticket-kan lama helin."};if(ticket.status==="closed")return{error:"Ticket-kan waa xiran yahay."};
 const {error}=await sb.from("ticket_messages").insert({ticket_id:ticketId,sender_id:user.id,message});if(error)return{error:"Fariinta lama dirin."};
 revalidatePath("/support/"+ticketId);return{success:"Fariinta waa la diray."};
}
