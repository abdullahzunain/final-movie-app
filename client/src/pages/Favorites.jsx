import React, { useEffect, useState } from "react";
export default function Favorites(){
  const API = import.meta.env.VITE_API || "/api";
  const [movies,setMovies]=useState([]);
  useEffect(()=>{ const token = localStorage.getItem('token'); if(!token){ setMovies([]); return; } fetch(`${API}/users/favorites`, { headers: { Authorization: `Bearer ${token}` } }).then(r=>r.json()).then(d=>setMovies(d)).catch(()=>{}); },[]);
  return (<div><h1 className="big-title">Your Favorites</h1><div className="grid">{movies.map(m=> (<div key={m._id} className="card"><img className="poster" src={m.poster} alt=""/><h4>{m.title}</h4><div className="small-muted">{m.year}</div></div>))}</div></div>);
}
