"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import "./Navbar.scss";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [selectedCountry, setSelectedCountry] = useState("United States");
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleLanguage = () => setIsLanguageOpen((prev) => !prev);

  // Scroll progress calculation
  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = scrollTop / docHeight;
      setScrollProgress(scrollPercent * 100);
    };

    window.addEventListener('scroll', updateScrollProgress);
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "es", name: "Spanish", flag: "🇪🇸" },
    { code: "fr", name: "French", flag: "🇫🇷" },
    { code: "de", name: "German", flag: "🇩🇪" },
    { code: "zh", name: "Chinese", flag: "🇨🇳" },
    { code: "ja", name: "Japanese", flag: "🇯🇵" },
    { code: "ar", name: "Arabic", flag: "🇸🇦" },
    { code: "hi", name: "Hindi", flag: "🇮🇳" }
  ];

  const countries = [
    { code: "US", name: "United States", flag: "🇺🇸" },
    { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
    { code: "CA", name: "Canada", flag: "🇨🇦" },
    { code: "AU", name: "Australia", flag: "🇦🇺" },
    { code: "DE", name: "Germany", flag: "🇩🇪" },
    { code: "FR", name: "France", flag: "🇫🇷" },
    { code: "JP", name: "Japan", flag: "🇯🇵" },
    { code: "IN", name: "India", flag: "🇮🇳" },
    { code: "CN", name: "China", flag: "🇨🇳" },
    { code: "BR", name: "Brazil", flag: "🇧🇷" }
  ];

  const handleLanguageSelect = (language) => {
    setSelectedLanguage(language.name);
    setIsLanguageOpen(false);
    
    // Change the entire page language
    changePageLanguage(language.code);
    console.log(`Language changed to: ${language.name} (${language.code})`);
  };

  const handleCountrySelect = (country) => {
    setSelectedCountry(country.name);
    console.log(`Country changed to: ${country.name} (${country.code})`);
  };

  // Function to change page language
  const changePageLanguage = (languageCode) => {
    // Set the lang attribute on the html element
    document.documentElement.lang = languageCode;
    
    // Store the selected language in localStorage for persistence
    localStorage.setItem('preferredLanguage', languageCode);
    
    // Dispatch a custom event that other components can listen to
    window.dispatchEvent(new CustomEvent('languageChanged', {
      detail: { language: languageCode }
    }));
    
    // You can add more language-specific logic here
    // For example: update content, call translation API, etc.
    
    console.log(`Page language changed to: ${languageCode}`);
  };

  // Initialize language from localStorage on component mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage) {
      const language = languages.find(lang => lang.code === savedLanguage);
      if (language) {
        setSelectedLanguage(language.name);
        changePageLanguage(savedLanguage);
      }
    }
  }, []);

  // Close language dropdown when clicking outside or pressing ESC
  useEffect(() => {
    const handleClickOutside = (event) => {
      const target = event.target;
      if (!target.closest('.language-selector') && !target.closest('.language-dropdown-modal')) {
        setIsLanguageOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsLanguageOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          {/* Logo */}
          <div className="nav-logo">
            <Link href="/" onClick={closeMenu}>
              POS System
            </Link>
          </div>

          {/* Navigation Links */}
          <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
            <li className="nav-item">
              <Link href="/" className="nav-link" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/pages/About" className="nav-link" onClick={closeMenu}>
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/pages/Pos" className="nav-link" onClick={closeMenu}>
                POS App
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/pages/Contact" className="nav-link" onClick={closeMenu}>
                Contact
              </Link>
            </li>
          </ul>

          {/* Language & Country Selector */}
          <div className="nav-selectors">
            <div className="country-selector">
              <select 
                value={selectedCountry}
                onChange={(e) => {
                  const country = countries.find(c => c.name === e.target.value);
                  if (country) handleCountrySelect(country);
                }}
                className="country-select"
              >
                {countries.map((country) => (
                  <option key={country.code} value={country.name}>
                    {country.flag}
                  </option>
                ))}
              </select>
            </div>

            <div className="language-selector">
              <button className="language-button" onClick={toggleLanguage}>
                <span className="selected-language">
                  {languages.find(lang => lang.name === selectedLanguage)?.flag} {selectedLanguage}
                </span>
                <span className={`dropdown-arrow ${isLanguageOpen ? "active" : ""}`}>▼</span>
              </button>

              {/* Desktop Dropdown */}
              {isLanguageOpen && typeof window !== 'undefined' && window.innerWidth > 768 && (
                <div className="language-dropdown">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      className={`language-option ${selectedLanguage === language.name ? "selected" : ""}`}
                      onClick={() => handleLanguageSelect(language)}
                    >
                      <span className="language-flag">{language.flag}</span>
                      <span className="language-name">{language.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* CTA Button */}
          <div className="nav-cta">
            <button className="cta-button">Get Started</button>
          </div>

          {/* Mobile Menu Button */}
          <div className="nav-toggle" onClick={toggleMenu}>
            <span className={`bar ${isMenuOpen ? "active" : ""}`}></span>
            <span className={`bar ${isMenuOpen ? "active" : ""}`}></span>
            <span className={`bar ${isMenuOpen ? "active" : ""}`}></span>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="scroll-progress-bar">
          <div 
            className="scroll-progress-fill" 
            style={{ width: `${scrollProgress}%` }}
          ></div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && <div className="nav-overlay" onClick={closeMenu}></div>}
      </nav>

      {/* Full Page Language Modal for Mobile */}
      {isLanguageOpen && (
        <div className="language-modal-overlay" onClick={() => setIsLanguageOpen(false)}>
          <div className="language-dropdown-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="language-dropdown-close"
              onClick={() => setIsLanguageOpen(false)}
            >
              ×
            </button>
            <div className="language-dropdown-header">
              <h3>Select Language</h3>
            </div>
            <div className="language-options-container">
              {languages.map((language) => (
                <button
                  key={language.code}
                  className={`language-option ${selectedLanguage === language.name ? "selected" : ""}`}
                  onClick={() => handleLanguageSelect(language)}
                >
                  <span className="language-flag">{language.flag}</span>
                  <span className="language-name">{language.name}</span>
                  <span className="checkmark">✓</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}