import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import './Reviews.css';

const reviews = [
  { id: 1, name: 'Rajesh Sharma', role: 'Customer', text: 'Excellent quality marble and genuine pricing. Their collection is one of the best in the city.' },
  { id: 2, name: 'Amit Patel', role: 'Customer', text: 'Beautiful Italian marble for my villa. Delivery was on time.' },
  { id: 3, name: 'Neha Gupta', role: 'Customer', text: 'Very cooperative staff with premium collection.' },
];

const Reviews = () => {
  return (
    <section className="section reviews section-dark" id="testimonials">
      <div className="container">
        <div className="text-center mb-xl">
          <h4 className="section-subtitle text-accent">Testimonials</h4>
          <h2 className="heading-lg">What Our Clients Say</h2>
        </div>
        
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <motion.div 
              key={review.id} 
              className="review-card glass"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Quote size={40} className="quote-icon text-accent" />
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#d4af37" color="#d4af37" />
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="reviewer-info">
                <h4 className="reviewer-name">{review.name}</h4>
                <span className="reviewer-role text-accent">{review.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
