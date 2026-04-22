import { useState } from "react";
import "./Navbar.css";
import {
  FaHome,
  FaBriefcase,
  FaUser,
  FaProjectDiagram,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaMicrochip
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      {/* LOGO (CLICK → HOME) */}
      <div className="logo" onClick={closeMenu}>
        <Link to="/" className="logo-link">
          <FaMicrochip className="logo-icon" />
          <span className="logo-text">MOHZ_TECH</span>
        </Link>
      </div>

      {/* HAMBURGER */}
      <div className="hamburger" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* MENU */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li onClick={closeMenu}>
          <FaHome className="icon" />
          <Link to="/">Home</Link>
        </li>

        <li onClick={closeMenu}>
          <FaBriefcase className="icon" />
          <Link to="/services">Services</Link>
        </li>

        <li onClick={closeMenu}>
          <FaUser className="icon" />
          <Link to="/team">Team</Link>
        </li>

        <li onClick={closeMenu}>
          <FaProjectDiagram className="icon" />
          <Link to="/services">Projects</Link>
        </li>

        <li onClick={closeMenu}>
          <FaEnvelope className="icon" />
          <Link to="/contact">Contact</Link>
        </li>

        <li className="email">account@tech.com</li>
      </ul>

    </nav>
  );
}

export default Navbar;