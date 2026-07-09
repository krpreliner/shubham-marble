import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-logo">
              <span className="logo-text">SHUBHAM</span>
              <span className="logo-subtext">MARBLE</span>
            </h3>
            <p className="text-grey mt-4 mb-4">
              Your trusted partner for premium luxury marble, granite, and tiles. Elevating spaces with timeless elegance.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon">Fb</a>
              <a href="#" className="social-icon">Ig</a>
              <a href="#" className="social-icon">In</a>
              <a href="#" className="social-icon">Pt</a>
            </div>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#about">About</a></li>
              <li><a href="#collection">Collections</a></li>
              <li><a href="#gallery">Projects</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="https://maps.google.com" target="_blank" rel="noreferrer">Google Maps</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Our Products</h4>
            <ul className="footer-links">
              <li><a href="#collection">Indian Marble</a></li>
              <li><a href="#collection">Italian Marble</a></li>
              <li><a href="#collection">Granite</a></li>
              <li><a href="#collection">Designer Tiles</a></li>
            </ul>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-contact">
              <li><MapPin size={18} className="text-accent" /> Premium Gallery, Main Road</li>
              <li><Phone size={18} className="text-accent" /> +91 6206939380</li>
              <li><Mail size={18} className="text-accent" /> info@shubhammarble.com</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="text-grey">&copy; {new Date().getFullYear()} Shubham Marble. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
