"use client";

import { useActionState } from "react";
import {
  createAdCampaign, createAppointment, createBusinessTask, createCourse,
  createEvent, createServiceListing, type ActionState,
} from "@/app/actions";

const empty: ActionState = {};
function Feedback({ state }: { state: ActionState }) {
  return <>{state.error && <p className="form-error" role="alert">{state.error}</p>}{state.success && <p className="form-success" role="status">{state.success}</p>}</>;
}

export function ServiceListingForm() {
  const [state, action, pending] = useActionState(createServiceListing, empty);
  return <form action={action} className="form-card"><label>Magaca adeegga<input name="title" required minLength={3}/></label><label>Qaybta<select name="category"><option value="technology">Technology</option><option value="design">Design</option><option value="repairs">Dayactir</option><option value="transport">Gaadiid</option><option value="education">Waxbarasho</option><option value="other">Kale</option></select></label><label>Magaalada<input name="city" defaultValue="Muqdisho" required/></label><label>Qiimaha (USD, ikhtiyaari)<input name="price" type="number" min="0" step="0.01"/></label><label>Faahfaahin<textarea name="description" required minLength={15} rows={4}/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Gudbinaya...":"Gudbi adeeg"}</button></form>;
}

export function EventForm() {
  const [state, action, pending] = useActionState(createEvent, empty);
  return <form action={action} className="form-card"><label>Magaca dhacdada<input name="title" required minLength={3}/></label><label>Goobta<input name="venue"/></label><label>Magaalada<input name="city" defaultValue="Muqdisho" required/></label><label>Taariikhda iyo waqtiga<input name="startsAt" type="datetime-local" required/></label><label>Qiimaha gelitaanka (USD)<input name="price" type="number" min="0" step="0.01" defaultValue="0"/></label><label>Faahfaahin<textarea name="description" required minLength={15} rows={4}/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Gudbinaya...":"Gudbi dhacdo"}</button></form>;
}

export function CourseForm() {
  const [state, action, pending] = useActionState(createCourse, empty);
  return <form action={action} className="form-card"><label>Magaca koorsada<input name="title" required minLength={3}/></label><label>Qiimaha (USD)<input name="price" type="number" min="0" step="0.01" defaultValue="0"/></label><label>Faahfaahin<textarea name="description" required minLength={15} rows={5}/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Gudbinaya...":"Gudbi koorso"}</button></form>;
}

export function AppointmentForm({ providers }: { providers: { id: string; label: string }[] }) {
  const [state, action, pending] = useActionState(createAppointment, empty);
  return <form action={action} className="form-card"><label>Adeeg-bixiyaha<select name="providerId" required defaultValue=""><option value="" disabled>Dooro adeeg-bixiye</option>{providers.map(p=><option key={p.id} value={p.id}>{p.label}</option>)}</select></label><label>Ujeeddada ballanta<input name="title" required/></label><label>Taariikhda iyo waqtiga<input name="startsAt" type="datetime-local" required/></label><label>Faahfaahin<textarea name="notes" rows={3}/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Diraya...":"Codso ballan"}</button></form>;
}

export function BusinessTaskForm({ businesses }: { businesses: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState(createBusinessTask, empty);
  return <form action={action} className="form-card"><label>Ganacsiga<select name="businessId" required defaultValue=""><option value="" disabled>Dooro ganacsi</option>{businesses.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select></label><label>Magaca hawsha<input name="title" required minLength={3}/></label><label>Waqtiga kama dambaysta ah<input name="dueAt" type="datetime-local"/></label><label>Faahfaahin<textarea name="description" rows={4}/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Kaydinaya...":"Kaydi hawsha"}</button></form>;
}

export function AdCampaignForm({ businesses }: { businesses: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState(createAdCampaign, empty);
  return <form action={action} className="form-card"><label>Ganacsiga<select name="businessId" required defaultValue=""><option value="" disabled>Dooro ganacsi</option>{businesses.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select></label><label>Cinwaanka xayeysiiska<input name="title" required minLength={3}/></label><label>Miisaaniyadda USD<input name="budget" type="number" min="0" step="0.01" defaultValue="0"/></label><label>Qoraalka xayeysiiska<textarea name="content" required minLength={10} rows={4}/></label><Feedback state={state}/><button className="button primary" disabled={pending}>{pending?"Gudbinaya...":"Gudbi xayeysiis"}</button></form>;
}
