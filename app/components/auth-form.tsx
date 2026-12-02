"use client";
import { useActionState } from "react";
import { requestPasswordReset, signIn, signUp, updatePassword, type ActionState } from "@/app/actions";
const initial:ActionState={};
export function AuthForm({mode}:{mode:"login"|"signup"}){
 const [state,action,pending]=useActionState(mode==="login"?signIn:signUp,initial);
 return <form action={action} className="form-card">
 {mode==="signup"&&<label>Magaca oo buuxa<input name="fullName" required minLength={2} autoComplete="name"/></label>}
 <label>Email<input name="email" type="email" required autoComplete="email"/></label>
 <label>Password<input name="password" type="password" required minLength={8} autoComplete={mode==="login"?"current-password":"new-password"}/></label>
 {state.error&&<p className="form-error" role="alert">{state.error}</p>}{state.success&&<p className="form-success" role="status">{state.success}</p>}
 <button className="button primary full" disabled={pending}>{pending?"Sug...":mode==="login"?"Gal akoonka":"Samee akoon"}</button></form>;
}
export function PasswordResetRequestForm(){
 const [state,action,pending]=useActionState(requestPasswordReset,initial);
 return <form action={action} className="form-card"><label>Email<input name="email" type="email" required autoComplete="email"/></label>{state.error&&<p className="form-error" role="alert">{state.error}</p>}{state.success&&<p className="form-success" role="status">{state.success}</p>}<button className="button primary" disabled={pending}>{pending?"Diraya...":"Dir reset link"}</button></form>;
}
export function PasswordUpdateForm(){
 const [state,action,pending]=useActionState(updatePassword,initial);
 return <form action={action} className="form-card"><label>Password cusub<input name="password" type="password" minLength={8} required autoComplete="new-password"/></label>{state.error&&<p className="form-error" role="alert">{state.error}</p>}{state.success&&<p className="form-success" role="status">{state.success}</p>}<button className="button primary" disabled={pending}>{pending?"Cusboonaysiinaya...":"Cusboonaysii password"}</button></form>;
}
