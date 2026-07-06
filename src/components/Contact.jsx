import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact-wrapper glass-dark">
          <div className="contact-info">
            <h4 className="section-subtitle text-accent">Get in Touch</h4>
            <h2 className="heading-md text-white mb-2">Visit Our Showroom</h2>
            <p className="text-light-grey mb-4">
              Experience the luxury of premium stone in person. Our experts are ready to guide you.
            </p>
            
            <div className="info-list">
              <div className="info-item">
                <MapPin className="text-accent" size={24} />
                <div>
                  <h4 className="info-title">Shubham Marble</h4>
                  <p className="text-grey">Premium Stone Gallery, Main Road</p>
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
                <Mail className="text-accent" size={24} />
                <div>
                  <h4 className="info-title">Email</h4>
                  <p className="text-grey">info@shubhammarble.com</p>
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
          </div>
          
          <div className="contact-form-wrapper">
            <h3 className="heading-sm text-white mb-2">Send an Enquiry</h3>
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
                  <option value="tiles">Tiles</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea rows="4" placeholder="Your Message" required></textarea>
              </div>
              <button type="submit" className="btn btn-accent w-100">Submit Request</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
