import { useState } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context.jsx";
import LogoutButton from "./LogoutButton.jsx";

export default function Navbar() {
  const { user } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <header>
      <h1>LearnHub</h1>
      <div className="menu-icon" onClick={() => setOpen(!open)}>{open ? "✖" : "☰"}</div>
      <nav id="navbar" className={open ? "show" : ""} onClick={() => setOpen(false)}>
        <Link to="/">Home</Link>
        <a href="/#features">Features</a>
        <Link to="/courses">Courses</Link>
        <Link to="/contact">Contact</Link>
        {user ? (
          <div id="userSection" className="user-info" style={{ display: "flex" }}>
            <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
            <Link to={user.role === "admin" ? "/admin/dashboard" : "/student/dashboard"} id="userName" className="user-link">
              {user.name}
            </Link>
            <div className="logout-form">
              <LogoutButton id="logoutBtn" />
            </div>
          </div>
        ) : (
          <div id="authLinks" style={{ display: "flex" }}>
            <Link to="/login" className="btn">Login</Link>
            <Link to="/register" className="btn">Register</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
