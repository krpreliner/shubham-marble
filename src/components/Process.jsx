import React from 'react';
import { motion } from 'framer-motion';
import { Search, MessageSquare, CheckCircle, Truck, Wrench } from 'lucide-react';
import './Process.css';

const steps = [
  { id: 1, title: 'Choose Marble', desc: 'Browse our massive inventory of premium stones.', icon: <Search size={28} /> },
  { id: 2, title: 'Get Expert Consultation', desc: 'Discuss your project needs with our specialists.', icon: <MessageSquare size={28} /> },
  { id: 3, title: 'Finalize Design', desc: 'Confirm selections and receive an exact quote.', icon: <CheckCircle size={28} /> },
  { id: 4, title: 'Delivery', desc: 'Safe and secure transport to your project site.', icon: <Truck size={28} /> },
  { id: 5, title: 'Professional Installation', desc: 'Expert laying by our trained craftsmen.', icon: <Wrench size={28} /> },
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
