import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Collection.css';

const categories = [
  { id: 1, name: 'Italian Marble', image: '/images/product_italian_1783332537297.png' },
  { id: 2, name: 'Premium Granite', image: '/images/product_granite_1783332546714.png' },
  { id: 3, name: 'Vitrified Tiles', image: '/images/project_bathroom_1783332558947.png' },
  { id: 4, name: 'Elevation Stone', image: '/images/project_living_room_1783332597724.png' },
];

const Collection = () => {
  return (
    <section className="section section-dark collection" id="collection">
      <div className="container">
        <div className="text-center mb-xl">
          <h4 className="section-subtitle text-accent">Premium Collection</h4>
          <h2 className="heading-lg">Discover Our Categories</h2>
        </div>
        
        <div className="collection-grid">
          {categories.map((cat, index) => (
            <motion.div 
              key={cat.id} 
              className="category-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="category-img-wrapper img-zoom-container">
                <img src={cat.image} alt={cat.name} className="category-image" />
                <div className="category-overlay">
                  <h3 className="category-name">{cat.name}</h3>
                  <button className="btn btn-outline-white explore-btn">
                    Explore <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;
