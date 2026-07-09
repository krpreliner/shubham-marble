import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, FileText, CalendarCheck } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact-wrapper glass-dark">
          <div className="contact-info">
            <h4 className="section-subtitle text-accent">Get in Touch</h4>
            <h2 className="heading-md text-primary mb-2">Visit Our Showroom</h2>
            <p className="text-grey mb-4">
              Experience the luxury of premium stone in person. Book a free site consultation or request a quotation.
            </p>
            
            <div className="info-list">
              <div className="info-item">
                <MapPin className="text-accent" size={24} />
                <div>
                  <h4 className="info-title">Shubham Marble Showroom</h4>
                  <p className="text-grey">Premium Stone Gallery, Main Road, India</p>
                </div>
              </div>
              <div className="info-item">
                <Phone className="text-accent" size={24} />
                <div>
                  <h4 className="info-title">Call Us</h4>
                  <p className="text-grey">6206939380</p>
                </div>
              </div>
              <div className="info-item">
                <Clock className="text-accent" size={24} />
                <div>
                  <h4 className="info-title">Business Hours</h4>
                  <p className="text-grey">Mon - Sun: 9:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>

            <div className="contact-actions mt-lg">
              <button className="btn btn-primary" style={{ width: '100%', marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
                <CalendarCheck size={20} /> Book Free Site Consultation
              </button>
              <a href="https://wa.me/916206939380" target="_blank" rel="noreferrer" className="btn btn-accent" style={{ width: '100%', display: 'flex', gap: '0.5rem' }}>
                <MessageCircle size={20} /> WhatsApp Us
              </a>
            </div>
          </div>
          
          <div className="contact-form-wrapper">
            <h3 className="heading-sm text-primary mb-2">Request Quotation</h3>
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input type="tel" placeholder="Phone Number" required />
              </div>
              <div className="form-group">
                <select required>
                  <option value="" disabled selected>Interested In</option>
                  <option value="italian">Italian Marble</option>
                  <option value="indian">Indian Marble</option>
                  <option value="granite">Granite</option>
                  <option value="tiles">Designer Tiles</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea rows="4" placeholder="Project Details" required></textarea>
              </div>
              <button type="submit" className="btn btn-accent w-100" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                <FileText size={20} /> Get Free Quote
              </button>
            </form>
          </div>
        </div>
      </div>
      
      {/* Simple Google Maps iframe placeholder */}
      <div className="map-container mt-xl">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0645!2d77.1025!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzAwLjAiTiA3N8KwMDYnMDkuMCJF!5e0!3m2!1sen!2sin!4v1625123456789!5m2!1sen!2sin" 
          width="100%" 
          height="400" 
          style={{ border: 0, filter: 'grayscale(0.5)' }} 
          allowFullScreen="" 
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;
