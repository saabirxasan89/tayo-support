"use client";

import { useActionState } from "react";
import { applyForJob, createBusiness, createJob, createSupportTicket, type ActionState } from "@/app/actions";

const empty: ActionState = {};

function Feedback({ state }: { state: ActionState }) {
  return <>{state.error && <p className="form-error" role="alert">{state.error}</p>}{state.success && <p className="form-success" role="status">{state.success}</p>}</>;
}

export function SupportTicketForm() {
  const [state, action, pending] = useActionState(createSupportTicket, empty);
  return <form action={action} className="form-card"><label>Cinwaanka<input name="subject" required minLength={4}/></label><label>Qaybta<select name="category"><option value="general">Guud</option><option value="technical">Farsamo</option><option value="jobs">Shaqooyin</option><option value="business">Ganacsi</option></select></label><label>Faahfaahinta<textarea name="message" required minLength={10} rows={5}/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Diraya...":"Gudbi codsiga"}</button></form>;
}

export function BusinessForm() {
  const [state, action, pending] = useActionState(createBusiness, empty);
  return <form action={action} className="form-card"><label>Magaca ganacsiga<input name="name" required minLength={2}/></label><label>Qaybta<select name="category"><option value="retail">Dukaan / Retail</option><option value="technology">Technology</option><option value="services">Adeegyo</option><option value="education">Waxbarasho</option><option value="logistics">Gaadiid / Logistics</option><option value="other">Kale</option></select></label><label>Magaalada<input name="city" defaultValue="Muqdisho" required/></label><label>Faahfaahin<textarea name="description" required minLength={10} rows={4}/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Kaydinaya...":"Diiwaangeli ganacsi"}</button></form>;
}

export function JobForm() {
  const [state, action, pending] = useActionState(createJob, empty);
  return <form action={action} className="form-card"><label>Magaca shaqada<input name="title" required minLength={3}/></label><label>Nooca shaqada<select name="employmentType"><option value="full_time">Full-time</option><option value="part_time">Part-time</option><option value="contract">Contract</option><option value="internship">Internship</option><option value="remote">Remote</option></select></label><label>Magaalada<input name="city" defaultValue="Muqdisho" required/></label><label>Faahfaahinta<textarea name="description" required minLength={20} rows={5}/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Gudbinaya...":"Gudbi shaqo"}</button></form>;
}

export function JobApplicationForm({ jobId }: { jobId: string }) {
  const [state, action, pending] = useActionState(applyForJob, empty);
  return <form action={action} className="form-card"><input type="hidden" name="jobId" value={jobId}/><label>Warqadda codsiga<textarea name="coverLetter" rows={6} placeholder="Sharax sababta aad ugu habboon tahay shaqadan..."/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Gudbinaya...":"Gudbi codsiga"}</button></form>;
}
