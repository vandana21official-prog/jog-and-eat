import React from "react";
import logo from "../assets/images/logo.png";
import "./nav.css";

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main">
        <a className="brand-logo" href="#home" aria-label="Jog & Eat home">
          <img src={logo} alt="Jog & Eat" />
        </a>

        <div className="navbar-links">
          <a href="#home" aria-current="page">Home</a>
          <a href="#why-us">Why Us</a>
          <a href="#menu">Menu</a>
          <a href="#tracker">Tracker</a>
          <span className="navbar-upcoming">
            7 Bite <em>Coming Soon</em>
          </span>
        </div>

        <a className="navbar-enquire" href="#enquire">
          <svg viewBox="0 0 32 28" fill="currentColor" aria-hidden="true">
            <path d="M1.6 12.8 29.1 1c1-.4 1.8.2 1.6 1.4l-4.5 23.4c-.2 1-1 1.5-2 1L15 20.2 10.7 24l.8-6.8L26 4.9 8.7 15.7 1.6 14c-.8-.2-.8-.9 0-1.2Z" />
          </svg>
          Enquire
        </a>
      </nav>
    </header>
  );
}
