import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Gem, ThumbsUp, Truck, PenTool } from 'lucide-react';
import './WhyChooseUs.css';

const reasons = [
  { id: 1, title: 'Premium Quality', icon: <Gem size={32} />, desc: '100% genuine and high-grade materials.' },
  { id: 2, title: 'Huge Collection', icon: <Layers size={32} />, desc: 'Extensive variety of designs and colors.' },
  { id: 3, title: 'Genuine Pricing', icon: <ShieldCheck size={32} />, desc: 'Transparent and competitive pricing.' },
  { id: 4, title: 'Expert Guidance', icon: <ThumbsUp size={32} />, desc: 'Consultation from industry experts.' },
  { id: 5, title: 'Home Delivery', icon: <Truck size={32} />, desc: 'Safe and timely delivery to your site.' },
  { id: 6, title: 'Custom Orders', icon: <PenTool size={32} />, desc: 'Tailor-made solutions for specific needs.' },
];

const WhyChooseUs = () => {
  return (
    <section className="section why-choose-us">
      <div className="container">
        <div className="text-center mb-xl">
          <h4 className="section-subtitle text-accent">Our Promise</h4>
          <h2 className="heading-lg">Why Choose Us</h2>
        </div>
        
        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <motion.div 
              key={reason.id} 
              className="reason-card hover-lift"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="reason-icon text-accent">{reason.icon}</div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="text-grey">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
