import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  const phoneNumber = '916206939380';
  const prebuiltMessage = encodeURIComponent(
    "Hello Shubham Marble,\n\nI am interested in your premium collection. Please assist me.\n\n*My Details:*\nName: \nRequirement: \nLocation: "
  );

  return (
    <motion.a 
      href={`https://wa.me/${phoneNumber}?text=${prebuiltMessage}`}
      target="_blank" 
      rel="noopener noreferrer"
      className="floating-whatsapp hover-lift"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
    >
      <MessageCircle size={32} />
    </motion.a>
  );
};

export default FloatingWhatsApp;
