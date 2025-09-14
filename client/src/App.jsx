import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import MovieDetail from "./pages/MovieDetail.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Favorites from "./pages/Favorites.jsx";
import Admin from "./pages/Admin.jsx";

export default function App(){
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;
  const logout = ()=>{ localStorage.removeItem("token"); localStorage.removeItem("user"); window.location.href="/"; };
  return (<div>
    <nav className="nav"><div><strong>🎬 MovieApp</strong></div><div className="nav-right"><Link to="/" className="btn">Home</Link><Link to="/favorites" className="btn">Favorites</Link>{!token ? <Link to="/login" className="btn">Login</Link> : <><span className="user-badge">Hi, {user?.name}</span>{user?.isAdmin && <Link to="/admin" className="btn" style={{marginLeft:8}}>Admin Panel</Link>}<button className="btn" onClick={logout}>Logout</button></>}</div></nav>
    <div className="container">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/movie/:id" element={<MovieDetail/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/favorites" element={<Favorites/>} />
        <Route path="/admin" element={<Admin/>} />
      </Routes>
    </div>
  </div>);
}
