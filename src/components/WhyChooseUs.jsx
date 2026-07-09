import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Gem, Truck, Users, Tag, Package, Wrench, Briefcase } from 'lucide-react';
import './WhyChooseUs.css';

const reasons = [
  { id: 1, title: '1000+ Happy Customers', icon: <Users size={32} />, desc: 'Trusted by families and businesses across India.' },
  { id: 2, title: 'Premium Quality Stone', icon: <Gem size={32} />, desc: '100% genuine and defect-free materials.' },
  { id: 3, title: 'Affordable Pricing', icon: <Tag size={32} />, desc: 'Competitive market rates with no hidden costs.' },
  { id: 4, title: 'Large Ready Stock', icon: <Package size={32} />, desc: 'Massive warehouse inventory ready to ship.' },
  { id: 5, title: 'Experienced Team', icon: <Briefcase size={32} />, desc: 'Decades of expertise in natural stone.' },
  { id: 6, title: 'Safe Delivery', icon: <Truck size={32} />, desc: 'Secure transportation to your project site.' },
  { id: 7, title: 'Installation Guidance', icon: <Wrench size={32} />, desc: 'Professional advice for perfect laying.' },
  { id: 8, title: 'Wide Product Range', icon: <Layers size={32} />, desc: 'Endless varieties of Indian and imported stones.' },
];

const WhyChooseUs = () => {
  return (
    <section className="section why-choose-us" id="why-choose-us">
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
