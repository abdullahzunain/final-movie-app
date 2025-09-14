import React, { useState } from "react";
export default function Login(){
  const API = import.meta.env.VITE_API || "/api";
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [err,setErr]=useState('');
  async function submit(e){ e.preventDefault(); setErr(''); try{ const res = await fetch(`${API}/auth/login`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) }); const d = await res.json(); if(!res.ok) throw new Error(d.message || 'Login failed'); localStorage.setItem('token', d.token); localStorage.setItem('user', JSON.stringify(d.user)); window.location.href = '/'; }catch(e){ setErr(e.message); } }
  return (<form onSubmit={submit} className="card" style={{maxWidth:420,margin:'40px auto',padding:24}}><h2 style={{textAlign:'center'}}>Login</h2>{err && <p style={{color:'salmon'}}>{err}</p>}<input className="form-input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><input className="form-input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><button className="btn" type="submit" style={{width:'100%',marginTop:8}}>Sign in</button></form>);
}
