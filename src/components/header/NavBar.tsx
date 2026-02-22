import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      {/* Logo */}
      <Link to="/" className="navbar__brand">
        <div className="navbar__logo-mark">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="10" cy="14" r="8" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="18" cy="14" r="8" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        <span className="navbar__wordmark">AsOne</span>
      </Link>

      {/* Desktop Nav */}
      <nav className="navbar__links" aria-label="Main navigation">
        {[
          { to: "/", label: "Home" },
          { to: "/about", label: "About" },
          { to: "/services", label: "Services" },
          { to: "/gallery", label: "Gallery" },
          { to: "/testimonials", label: "Testimonials" },
          { to: "/faqs", label: "FAQs" },
          { to: "/contact", label: "Contact" },
        ].map(({ to, label }) => (
          <Link key={to} to={to} className="navbar__link">
            {label}
          </Link>
        ))}
      </nav>

      {/* CTA */}
      <div className="navbar__actions">
        <Link to="/enroll" className="navbar__cta">
          Enroll Now
        </Link>

        {/* Hamburger */}
        <button
          className={`navbar__hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`navbar__mobile ${menuOpen ? "navbar__mobile--open" : ""}`}>
        {[
          { to: "/", label: "Home" },
          { to: "/about", label: "About" },
          { to: "/services", label: "Services" },
          { to: "/gallery", label: "Gallery" },
          { to: "/testimonials", label: "Testimonials" },
          { to: "/faqs", label: "FAQs" },
          { to: "/contact", label: "Contact" },
        ].map(({ to, label }, i) => (
          <Link
            key={to}
            to={to}
            className="navbar__mobile-link"
            style={{ animationDelay: `${i * 0.06}s` }}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </Link>
        ))}
        <Link to="/enroll" className="navbar__cta navbar__cta--mobile" onClick={() => setMenuOpen(false)}>
          Enroll Now
        </Link>
      </div>
    </header>
  );
}

export default NavBar;