import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section className="section about" id="about">
      <div className="container grid about-grid">
        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img src="https://images.unsplash.com/photo-1600566753086-00f18efc2297?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Shubham Marble Showroom" className="about-image" />
          <div className="experience-badge glass-dark">
            <span className="years">10+</span>
            <span className="text">Years of<br/>Excellence</span>
          </div>
        </motion.div>
        
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="text-accent section-subtitle">About Us</h4>
          <h2 className="heading-lg about-title">Crafting Elegant Spaces Since Years</h2>
          <p className="body-lg text-grey about-text">
            Shubham Marble is your trusted destination for premium marble, granite, tiles and stone solutions. We help homeowners, architects, builders and interior designers create timeless interiors using carefully selected natural stones sourced from India's finest quarries and trusted international suppliers.
          </p>
          <ul className="about-features">
            <li><CheckCircle className="text-accent" size={20} /> Handpicked Premium Quality</li>
            <li><CheckCircle className="text-accent" size={20} /> Global Sourcing (Italy, Turkey, Spain)</li>
            <li><CheckCircle className="text-accent" size={20} /> Expert Consultation & Guidance</li>
            <li><CheckCircle className="text-accent" size={20} /> Trusted by Hundreds of Happy Customers</li>
          </ul>
          <a href="#contact" className="btn btn-primary mt-lg">Discover More</a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
