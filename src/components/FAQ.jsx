import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    question: 'What types of marble do you offer?',
    answer: 'We offer a wide variety of premium stones including Italian Marble (Statuario, Botticino, Dyna), Indian Marble (Makrana, Banswara), Granite, Onyx, Quartz, and high-quality Vitrified Tiles.'
  },
  {
    question: 'Do you provide delivery services?',
    answer: 'Yes, we provide safe and timely delivery services to your site. Delivery charges may apply based on the distance and order volume.'
  },
  {
    question: 'Can you help with installation?',
    answer: 'While we primarily supply the materials, we can recommend experienced and skilled contractors for professional installation to ensure the best finish.'
  },
  {
    question: 'How do I maintain Italian Marble?',
    answer: 'Italian marble should be cleaned with a pH-neutral cleaner. Avoid acidic substances like lemon or vinegar. We also recommend periodic polishing to maintain its premium shine.'
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section faq">
      <div className="container">
        <div className="text-center mb-xl">
          <h4 className="section-subtitle text-accent">Common Queries</h4>
          <h2 className="heading-lg">Frequently Asked Questions</h2>
        </div>
        
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{faq.question}</span>
                <ChevronDown 
                  size={24} 
                  className={`faq-icon ${openIndex === index ? 'rotate' : ''}`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="faq-answer-wrapper"
                  >
                    <div className="faq-answer text-grey">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
