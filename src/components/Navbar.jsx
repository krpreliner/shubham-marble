import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="logo">
          <span className="logo-text">SHUBHAM</span>
          <span className="logo-subtext">MARBLE</span>
        </a>

        <nav className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="#collection" onClick={() => setIsMobileMenuOpen(false)}>Marble</a>
          <a href="#granite" onClick={() => setIsMobileMenuOpen(false)}>Granite</a>
          <a href="#tiles" onClick={() => setIsMobileMenuOpen(false)}>Tiles</a>
          <a href="#projects" onClick={() => setIsMobileMenuOpen(false)}>Projects</a>
          <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)}>Gallery</a>
          <a href="#why-choose-us" onClick={() => setIsMobileMenuOpen(false)}>Why Us</a>
          <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a>
          <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQs</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
        </nav>

        <div className="nav-actions">
          <a href="tel:6206939380" className="nav-btn-call">
            <Phone size={18} />
            <span>6206939380</span>
          </a>
          <button className="btn btn-accent btn-quote">Get Quote</button>
          
          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
