import React from 'react';
import { motion } from 'framer-motion';
import { Palette, MapPin, MousePointer2, Truck, Wrench } from 'lucide-react';
import './Process.css';

const steps = [
  { id: 1, title: 'Choose Design', desc: 'Browse our extensive online collection.', icon: <Palette size={28} /> },
  { id: 2, title: 'Visit Showroom', desc: 'Experience the quality in person.', icon: <MapPin size={28} /> },
  { id: 3, title: 'Select Material', desc: 'Finalize your premium stone.', icon: <MousePointer2 size={28} /> },
  { id: 4, title: 'Delivery', desc: 'Safe delivery to your doorstep.', icon: <Truck size={28} /> },
  { id: 5, title: 'Installation Guide', desc: 'Expert tips for perfect laying.', icon: <Wrench size={28} /> },
];

const Process = () => {
  return (
    <section className="section process">
      <div className="container">
        <div className="text-center mb-xl">
          <h4 className="section-subtitle text-accent">How It Works</h4>
          <h2 className="heading-lg">Our Simple Process</h2>
        </div>
        
        <div className="timeline">
          {steps.map((step, index) => (
            <motion.div 
              key={step.id} 
              className="timeline-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="timeline-icon">{step.icon}</div>
              <div className="timeline-content">
                <h3 className="timeline-title">{step.title}</h3>
                <p className="text-grey">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
