import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, CheckCircle } from 'lucide-react';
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
            Transform Every Space with <br/>
            <span className="text-accent">Premium Marble & Tiles</span>
          </motion.h1>
          
          <motion.p 
            className="body-lg hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Discover India's finest collection of Italian Marble, Indian Marble, Granite, Quartz and Designer Tiles for homes, villas, hotels and commercial projects.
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
              Get Free Quote <FileText size={18} style={{ marginLeft: '8px' }} />
            </a>
          </motion.div>

          <motion.div 
            className="hero-badges"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <div className="badge"><CheckCircle size={16} className="text-accent" /> <span>Premium Quality</span></div>
            <div className="badge"><CheckCircle size={16} className="text-accent" /> <span>Best Market Price</span></div>
            <div className="badge"><CheckCircle size={16} className="text-accent" /> <span>Expert Installation Support</span></div>
            <div className="badge"><CheckCircle size={16} className="text-accent" /> <span>Pan India Supply</span></div>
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
