import React from "react";
import logo from "../assets/images/logo.png";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-columns">
        <div className="footer-brand" id="why-us">
          <a className="brand-logo" href="#home" aria-label="Jog & Eat home">
            <img src={logo} alt="Jog & Eat" />
          </a>
          <p className="footer-tagline">Eat healthy, stay fit.</p>
          <p className="footer-description">
            Healthy breakfast subscription for busy professionals, athletes and
            fitness lovers in Bangalore.
          </p>
        </div>

        <nav className="footer-links" aria-labelledby="quick-links">
          <h2 id="quick-links">Quick Links</h2>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#why-us">Why Us</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#tracker">Tracker</a></li>
            <li>7 Bite <em>(Coming Soon)</em></li>
            <li><a href="#enquire">Enquire</a></li>
          </ul>
        </nav>

        <section className="footer-menu" id="menu" aria-labelledby="menu-title">
          <h2 id="menu-title">Our Menu</h2>
          <ul>
            <li>
              <svg viewBox="0 0 52 52" aria-hidden="true">
                <path d="M3 23h46c-.6 9-6 16-13 19l-1 3H17l-1-3C9 39 3.6 32 3 23Z" />
                <path d="M7 23a6 6 0 0 1 7-7m-2-1c1-8 11-9 10-2-.3 2-3 3-4 1m7 5c1-5 5-7 9-5m-3-1c.2-5 9-5 10 2m-7 2c5-3 12 0 12 6M31 8c0-3 1-5 4-6" />
              </svg>
              Oats &amp; Toasts
            </li>
            <li>
              <svg viewBox="0 0 52 52" aria-hidden="true">
                <path d="M10 17h32l-5 32H15L10 17Zm3 0c1-5 5-9 10-9m6 0c6 0 10 4 11 9M25 17l3-13 5-2" />
                <path d="M30 28a5 5 0 1 1-7-1m2 2c0-3 2-5 6-5-1 3-3 5-6 5Z" />
              </svg>
              Smoothies
            </li>
            <li>
              <svg viewBox="0 0 52 52" aria-hidden="true">
                <path d="m8 4 5 3m0 4h28l-4 37H16l-3-37ZM29 28l9-19m-19 7h.5" />
                <path fill="currentColor" stroke="none" fillRule="evenodd"
                  d="M18 25c6-5 11 4 18-1l-2 19H20l-2-18Zm13 6a4 4 0 1 0-8 0 4 4 0 0 0 8 0Z" />
              </svg>
              Juices
            </li>
            <li>
              <svg viewBox="0 0 52 52" aria-hidden="true">
                <path d="M3 24h46c-.5 9-6 17-14 21H17C9 41 3.5 33 3 24Zm38 6-5 7" />
                <path d="M9 20c-6-5 1-12 6-7 2 2 2 4 2 6l-5-3m10 4a6 6 0 0 1 11 0m-5-5c-1-3-1-5 1-7M10 6l2 3m11-4c4-2 8-1 12 2l-3 4m-9-6 3 4" />
                <circle cx="41" cy="15" r="4.5" />
              </svg>
              Salads
            </li>
          </ul>
        </section>
      </div>

      <svg className="footer-waves" viewBox="0 0 1600 90" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="back-wave">
            <stop stopColor="#1c4b1e" />
            <stop offset=".5" stopColor="#4e8125" />
            <stop offset="1" stopColor="#557d00" />
          </linearGradient>
          <linearGradient id="front-wave">
            <stop stopColor="#9fe007" />
            <stop offset=".43" stopColor="#92d246" />
            <stop offset=".73" stopColor="#72b947" stopOpacity=".9" />
            <stop offset="1" stopColor="#a3d834" stopOpacity=".82" />
          </linearGradient>
          <linearGradient id="right-wave">
            <stop stopColor="#c5fc4b" />
            <stop offset="1" stopColor="#cbfc78" />
          </linearGradient>
        </defs>
        <path fill="url(#back-wave)" d="M570 90C703 65 863 0 966 1S1197 82 1430 65V90Z" />
        <path fill="url(#front-wave)" d="M0 5C92-15 262 68 400 68S615 11 760 45C830 62 906 88 948 90H0Z" />
        <path fill="url(#right-wave)" d="M1170 90C1294 81 1516 32 1600 35V90Z" />
      </svg>

      <div className="footer-bottom">
        <p>© 2026 Jog &amp; Eat. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#privacy-policy">Privacy Policy</a>
          <a href="#terms-of-service">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
