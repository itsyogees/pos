"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GrLanguage } from "react-icons/gr";
import { FaGlobe } from "react-icons/fa";
import { useLanguage } from "../../contexts/LanguageContext";
import { useRegion } from "../../contexts/RegionContext";
import "./Navbar.scss";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isRegionOpen, setIsRegionOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname();

  const { language, languages, changeLanguage, currentLanguage, t } = useLanguage();
  const { region, country, countries, changeRegion } = useRegion();

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleLanguage = () => setIsLanguageOpen((prev) => !prev);
  const toggleRegion = () => setIsRegionOpen((prev) => !prev);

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

  // Close language/region dropdowns when clicking outside or pressing ESC
  useEffect(() => {
    const handleClickOutside = (event) => {
      const target = event.target;
      if (!target.closest('.language-selector') && !target.closest('.language-dropdown-modal') &&
          !target.closest('.region-selector') && !target.closest('.region-dropdown-modal')) {
        setIsLanguageOpen(false);
        setIsRegionOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsLanguageOpen(false);
        setIsRegionOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Navigation items with translations
  const navItems = [
    { href: "/", label: "home" },
    { href: "/pages/About", label: "aboutProduct" },
    { href: "/pages/Pricing", label: "Pricing" },
    { href: "/pages/Contact", label: "contact" }
  ];

  // Check if a path is active
  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname?.startsWith(href);
  };

  const handleLanguageSelect = (selectedLanguage) => {
    changeLanguage(selectedLanguage.code);
    setIsLanguageOpen(false);
    console.log(`Language changed to: ${selectedLanguage.name} (${selectedLanguage.code})`);
  };

  const handleRegionSelect = (selectedCountry) => {
    changeRegion(selectedCountry.code);
    setIsRegionOpen(false);
    console.log(`Region changed to: ${selectedCountry.name} (${selectedCountry.code})`);
  };

  const handleDownloadClick = () => {
    // Scroll to download section if on home page, otherwise navigate to home
    if (window.location.pathname === '/') {
      const ctaSection = document.querySelector('.cta-section');
      if (ctaSection) {
        ctaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.location.href = '/';
    }
    closeMenu();
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          {/* Logo */}
          <div className="nav-logo">
            <Link href="/" onClick={closeMenu}>
              {t('appName')}
            </Link>
          </div>

          {/* Navigation Links */}
          <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`} id="nav-menu" role="menubar">
            {navItems.map((item, index) => {
              const active = isActive(item.href);
              return (
                <li key={index} className="nav-item" role="none">
                  <Link 
                    href={item.href} 
                    className={`nav-link ${active ? "active" : ""}`}
                    onClick={closeMenu}
                    role="menuitem"
                    aria-label={t(item.label)}
                    aria-current={active ? "page" : undefined}
                  >
                    {t(item.label)}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Language and Region Selectors */}
          <div className="nav-selectors">
            {/* Region Selector */}
            <div className="region-selector">
              <button 
                className="region-button" 
                onClick={toggleRegion}
                aria-label="Select Region"
                aria-expanded={isRegionOpen}
                aria-haspopup="true"
              >
                <span className="world-icon" aria-hidden="true"><FaGlobe/></span>
                <span className="region-flag">{country.flag}</span>
                <span className={`dropdown-arrow ${isRegionOpen ? "active" : ""}`} aria-hidden="true">▼</span>
              </button>

              {/* Desktop Dropdown */}
              {isRegionOpen && typeof window !== 'undefined' && window.innerWidth > 768 && (
                <div className="region-dropdown">
                  {countries.map((countryOption) => (
                    <button
                      key={countryOption.code}
                      className={`region-option ${region === countryOption.code ? "selected" : ""}`}
                      onClick={() => handleRegionSelect(countryOption)}
                    >
                      <span className="region-flag">{countryOption.flag}</span>
                      <span className="region-name">{countryOption.name}</span>
                      <span className="region-currency">{countryOption.currency.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Language Selector */}
            <div className="language-selector">
              <button 
                className="language-button" 
                onClick={toggleLanguage}
                aria-label={t('selectLanguage')}
                aria-expanded={isLanguageOpen}
                aria-haspopup="true"
              >
                <span className="world-icon" aria-hidden="true"><GrLanguage/></span>
                <span className={`dropdown-arrow ${isLanguageOpen ? "active" : ""}`} aria-hidden="true">▼</span>
              </button>

              {/* Desktop Dropdown */}
              {isLanguageOpen && typeof window !== 'undefined' && window.innerWidth > 768 && (
                <div className="language-dropdown">
                  {languages
                    .filter(lang => country.languages.includes(lang.code))
                    .map((language) => (
                      <button
                        key={language.code}
                        className={`language-option ${currentLanguage?.code === language.code ? "selected" : ""}`}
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
            <button 
              className="cta-button"
              aria-label={t('Download')}
              onClick={handleDownloadClick}
            >
              {t('Download')}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="nav-toggle" 
            onClick={toggleMenu}
            aria-label={isMenuOpen ? t('closeMenu') || "Close menu" : t('openMenu') || "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="nav-menu"
          >
            <span className={`bar ${isMenuOpen ? "active" : ""}`}></span>
            <span className={`bar ${isMenuOpen ? "active" : ""}`}></span>
            <span className={`bar ${isMenuOpen ? "active" : ""}`}></span>
          </button>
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

      {/* Full Page Region Modal for Mobile */}
      {isRegionOpen && (
        <div className="region-modal-overlay" onClick={() => setIsRegionOpen(false)}>
          <div className="region-dropdown-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="region-dropdown-close"
              onClick={() => setIsRegionOpen(false)}
            >
              ×
            </button>
            <div className="region-dropdown-header">
              <h3>Select Country/Region</h3>
            </div>
            <div className="region-options-container">
              {countries.map((countryOption) => (
                <button
                  key={countryOption.code}
                  className={`region-option ${region === countryOption.code ? "selected" : ""}`}
                  onClick={() => handleRegionSelect(countryOption)}
                >
                  <span className="region-flag">{countryOption.flag}</span>
                  <div className="region-info">
                    <span className="region-name">{countryOption.name}</span>
                    <span className="region-details">{countryOption.currency.symbol} {countryOption.currency.code} • {countryOption.taxSystem}</span>
                  </div>
                  <span className="checkmark">✓</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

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
              <h3>{t('selectLanguage')}</h3>
            </div>
            <div className="language-options-container">
              {languages
                .filter(lang => country.languages.includes(lang.code))
                .map((language) => (
                  <button
                    key={language.code}
                    className={`language-option ${currentLanguage?.code === language.code ? "selected" : ""}`}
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