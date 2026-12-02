"use client";

import { useActionState } from "react";
import { signIn, signUp, type ActionState } from "@/app/actions";

const initial: ActionState = {};

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const action = mode === "login" ? signIn : signUp;
  const [state, formAction, pending] = useActionState(action, initial);
  return <form action={formAction} className="form-card">
    {mode === "signup" && <label>Magaca oo buuxa<input name="fullName" required minLength={2} autoComplete="name" /></label>}
    <label>Email<input name="email" type="email" required autoComplete="email" /></label>
    <label>Password<input name="password" type="password" required minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>
    {state.error && <p className="form-error" role="alert">{state.error}</p>}
    {state.success && <p className="form-success" role="status">{state.success}</p>}
    <button className="button primary full" disabled={pending}>{pending ? "Sug..." : mode === "login" ? "Gal akoonka" : "Samee akoon"}</button>
  </form>;
}

export function SupportForm() {
  const [state, action, pending] = useActionState((awaitlessSupport as never), initial);
  return <form action={action} className="form-card">
    <label>Cinwaanka<input name="subject" required minLength={4}/></label>
    <label>Qaybta<select name="category"><option value="general">Guud</option><option value="technical">Farsamo</option><option value="jobs">Shaqooyin</option><option value="business">Ganacsi</option><option value="billing">Lacag-bixin</option></select></label>
    <label>Faahfaahinta<textarea name="message" required minLength={10} rows={5}/></label>
    {state.error && <p className="form-error">{state.error}</p>}{state.success && <p className="form-success">{state.success}</p>}
    <button className="button primary" disabled={pending}>{pending ? "Diraya..." : "Gudbi codsiga"}</button>
  </form>;
}
