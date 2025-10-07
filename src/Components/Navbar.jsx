import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* 🔥 Logo (Extreme Left) */}
        <div className="logo">
          <NavLink to="/">🔥 FireWolf Fitness</NavLink>
        </div>

        {/* 🔥 NavLinks (Extreme Right) */}
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/plans">Plans</NavLink>
          <NavLink to="/trainers">Trainers</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        {/* 🔥 Hamburger (Mobile) */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
