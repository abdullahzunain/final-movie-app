import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
export default function Home(){
  const API = import.meta.env.VITE_API || "/api";
  const [movies,setMovies]=useState([]);
  const [idx,setIdx]=useState(0);
  const [title,setTitle]=useState(''); const [year,setYear]=useState(''); const [poster,setPoster]=useState(''); const [desc,setDesc]=useState(''); const [msg,setMsg]=useState('');
  const user = localStorage.getItem('user')?JSON.parse(localStorage.getItem('user')):null;
  const isAdmin = user && user.isAdmin;

  useEffect(()=>{ fetch(`${API}/movies`).then(r=>r.json()).then(d=>setMovies(d)).catch(()=>{}); },[]);
  const next=()=>setIdx(i=> (i+1)%Math.max(1,movies.length));
  const prev=()=>setIdx(i=> (i-1+Math.max(1,movies.length))%Math.max(1,movies.length));

  async function addMovie(e){ e.preventDefault(); if(!isAdmin) return setMsg('Admin only'); try{ const res=await fetch(`${API}/movies`, { method:'POST', headers:{'Content-Type':'application/json','Authorization': `Bearer ${localStorage.getItem('token')}`}, body: JSON.stringify({ title, description: desc, year: Number(year), poster }) }); const data=await res.json(); if(!res.ok) throw new Error(data.message || 'Add failed'); setMovies([data,...movies]); setTitle(''); setYear(''); setPoster(''); setDesc(''); setMsg('Added'); }catch(e){ setMsg(e.message); } }

  async function delMovie(id){ if(!isAdmin) return alert('Admin only'); if(!confirm('Delete movie?')) return; try{ const res=await fetch(`${API}/movies/${id}`, { method:'DELETE', headers:{ Authorization:`Bearer ${localStorage.getItem('token')}` } }); if(!res.ok) throw new Error('Delete failed'); setMovies(movies.filter(m=>m._id!==id)); }catch(e){ alert(e.message); } }

  return (<div>
    <h1 className="big-title">Now Showing</h1>
    <div className="card" style={{position:'relative'}}>
      {movies.length>0 ? (<><img className="poster-large" src={movies[idx].poster} alt={movies[idx].title} /><button className="favorite-btn" style={{position:'absolute',left:12,top:12}} onClick={prev}>❮</button><button className="favorite-btn" style={{position:'absolute',right:12,top:12}} onClick={next}>❯</button><div style={{position:'absolute',left:20,bottom:20,color:'white'}}><h2 style={{margin:0}}>{movies[idx].title}</h2><div className="small-muted">{movies[idx].year}</div></div></>) : <div style={{padding:40}}>No movies</div>}
    </div>

    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:18}}><h2>All Movies</h2><small className="small-muted">Click poster to open details</small></div>
    <div className="grid" style={{marginTop:12}}>{movies.map(m=> (<div key={m._id} className="card"><Link to={`/movie/${m._id}`}><img className="poster" src={m.poster} alt={m.title} /><div style={{paddingTop:8}}><h4 style={{margin:0}}>{m.title}</h4><div className="small-muted">{m.year}</div></div></Link>{isAdmin && <div style={{marginTop:8}}><button className="btn" onClick={()=>delMovie(m._id)}>Delete</button></div>}</div>))}</div>

    {isAdmin && (<div style={{marginTop:24}} className="card"><h3>Add Movie (Admin)</h3><form onSubmit={addMovie}><input className="form-input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /><input className="form-input" placeholder="Year" value={year} onChange={e=>setYear(e.target.value)} /><input className="form-input" placeholder="Poster URL" value={poster} onChange={e=>setPoster(e.target.value)} /><textarea className="form-input" placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} /><button className="btn" type="submit">Add Movie</button></form>{msg && <div className="small-muted" style={{marginTop:8}}>{msg}</div>}</div>)}
  </div>);
}
