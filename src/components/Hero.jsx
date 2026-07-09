import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <video 
          className="hero-video"
          autoPlay 
          muted 
          loop 
          playsInline 
          preload="metadata"
        >
          <source src="/videos/istockphoto-2197660565-640_adpp_is.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Welcome to Shubham Marble
          </motion.p>
          
          <motion.h1 
            className="heading-xl hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Luxury Marble & Tiles for <br/>
            <span className="text-accent">Timeless Spaces</span>
          </motion.h1>
          
          <motion.p 
            className="body-lg hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Premium Italian, Imported & Indian Marble Collection Crafted to Elevate Every Home and Commercial Project.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a href="#collection" className="btn btn-accent hero-btn">
              Explore Collection <ArrowRight size={18} style={{ marginLeft: '8px' }} />
            </a>
            <a href="#contact" className="btn btn-outline-white hero-btn">
              Get Free Consultation <FileText size={18} style={{ marginLeft: '8px' }} />
            </a>
          </motion.div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
