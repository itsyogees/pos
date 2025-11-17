"use client";
import { useState } from "react";
import Link from "next/link";
import "./Navbar.scss";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container">
        <h2 className="logo">POS App</h2>

        {/* Hamburger menu */}
        <button
          className={`menuIcon${isMenuOpen ? " active" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          aria-controls="navLinks"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navigation Links - Fixed Link components */}
        <ul
          id="navLinks"
          className={`navLinks${isMenuOpen ? " active" : ""}`}
          role="menu"
        >
          <li>
            <Link 
              href="/" 
              onClick={closeMenu} 
              role="menuitem" 
              tabIndex={0}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              href="/about" 
              onClick={closeMenu} 
              role="menuitem" 
              tabIndex={0}
            >
              About
            </Link>
          </li>
          <li>
            <Link 
              href="/pos" 
              onClick={closeMenu} 
              role="menuitem" 
              tabIndex={0}
            >
              POS App
            </Link>
          </li>
          <li>
            <Link 
              href="/contact" 
              onClick={closeMenu} 
              role="menuitem" 
              tabIndex={0}
            >
              Contact
            </Link>
          </li>
        </ul>
        
        {/* Mobile overlay */}
        {isMenuOpen && <div className="menuOverlay" onClick={closeMenu}></div>}
      </div>
    </nav>
  );
}