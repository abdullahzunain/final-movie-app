import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
export default function MovieDetail(){
  const { id } = useParams();
  const API = import.meta.env.VITE_API || "/api";
  const [movie,setMovie]=useState(null);
  const [reviews,setReviews]=useState([]);
  const [stars,setStars]=useState(5);
  const [comment,setComment]=useState('');
  const [favList,setFavList]=useState([]);
  const user = localStorage.getItem('user')?JSON.parse(localStorage.getItem('user')):null;

  useEffect(()=>{ fetch(`${API}/movies/${id}`).then(r=>r.json()).then(d=>setMovie(d)).catch(()=>{}); fetch(`${API}/reviews/movie/${id}`).then(r=>r.json()).then(d=>setReviews(d)).catch(()=>{}); if(user) fetch(`${API}/users/favorites`, { headers:{ Authorization:`Bearer ${localStorage.getItem('token')}` } }).then(r=>r.json()).then(d=>setFavList(d.map(x=>x._id))).catch(()=>{}); },[id]);

  const isFav = favList.includes(id);

  async function toggleFav(){ if(!user){ alert('Login required'); return; } const res=await fetch(`${API}/users/favorites/toggle`, { method:'POST', headers:{ 'Content-Type':'application/json','Authorization':`Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify({ movieId: id }) }); const d=await res.json(); if(res.ok) setFavList(d.favorites.map(x=> x._id ? x._id : x)); else alert(d.message||'Failed'); }

  async function submitReview(e){ e.preventDefault(); if(!user){ alert('Login required'); return; } const res=await fetch(`${API}/reviews`, { method:'POST', headers:{ 'Content-Type':'application/json','Authorization':`Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify({ movie: id, stars: Number(stars), comment }) }); const d=await res.json(); if(res.ok){ setReviews([d,...reviews]); setComment(''); setStars(5); } else alert(d.message||'Failed'); }

  if(!movie) return <div>Loading...</div>;
  return (<div style={{display:'grid',gridTemplateColumns:'360px 1fr',gap:16}}><div className="card"><img className="poster-large" src={movie.poster} alt=""/><div style={{marginTop:8}}><button className="favorite-btn" onClick={toggleFav}>{isFav ? '★ Remove Favorite' : '☆ Add to Favorite'}</button></div><div style={{marginTop:8}} className="small-muted">Rating: {movie.rating ? movie.rating.toFixed(1) : '0.0'} ({movie.ratingsCount || 0})</div></div><div><div className="card"><h2>{movie.title}</h2><div className="small-muted">{movie.year}</div><p style={{marginTop:12}}>{movie.description}</p></div><div className="card" style={{marginTop:12}}><h3>Reviews</h3><form onSubmit={submitReview}><div style={{display:'flex',gap:8}}><select value={stars} onChange={e=>setStars(e.target.value)} className="form-input" style={{width:120}}>{[5,4,3,2,1].map(n=> <option key={n} value={n}>{n} stars</option>)}</select><button className="btn" type="submit">Submit Review</button></div><textarea className="form-input" placeholder="Write review..." value={comment} onChange={e=>setComment(e.target.value)} style={{marginTop:8}}/></form><div style={{marginTop:12}}>{reviews.map(r=> (<div key={r._id} className="review"><div style={{display:'flex',justifyContent:'space-between'}}><strong>{r.user?.name || 'User'}</strong><span className="small-muted">{r.stars}★</span></div><p style={{marginTop:8}}>{r.comment}</p></div>))}</div></div></div></div>);
}
