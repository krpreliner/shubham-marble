import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import './FeaturedProducts.css';

const allProducts = [
  { id: 1, name: 'Statuario White', category: 'Italian Marble', finish: 'Glossy', price: 'High', image: '/images/product_italian_1783332537297.png' },
  { id: 2, name: 'Black Galaxy', category: 'Granite', finish: 'Polished', price: 'Medium', image: '/images/product_granite_1783332546714.png' },
  { id: 3, name: 'Onyx Pearl', category: 'Imported Marble', finish: 'Glossy', price: 'High', image: '/images/project_hotel_lobby_1783332586103.png' },
  { id: 4, name: 'Wooden Ceramic', category: 'Tiles', finish: 'Matt', price: 'Low', image: '/images/project_bathroom_1783332558947.png' },
  { id: 5, name: 'Armani Grey', category: 'Italian Marble', finish: 'Honed', price: 'High', image: '/images/project_living_room_1783332597724.png' },
  { id: 6, name: 'Banswara White', category: 'Indian Marble', finish: 'Polished', price: 'Medium', image: '/images/hero_bg_1783332525791.png' },
];

const categories = ['All', 'Italian Marble', 'Indian Marble', 'Granite', 'Tiles'];

const FeaturedProducts = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory || (activeCategory === 'Tiles' && product.name.includes('Ceramic'));
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="section featured-products" id="products">
      <div className="container">
        <div className="products-header">
          <div>
            <h4 className="section-subtitle text-accent">Exclusive Selection</h4>
            <h2 className="heading-lg">Featured Products</h2>
          </div>
          
          <div className="products-controls">
            <div className="search-bar glass">
              <Search size={20} className="text-grey" />
              <input 
                type="text" 
                placeholder="AI-Powered Search (e.g. White Marble)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        <div className="filter-tabs">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="products-grid">
          <AnimatePresence>
            {filteredProducts.map(product => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id} 
                className="product-card hover-lift"
              >
                <div className="product-image-container img-zoom-container">
                  <img src={product.image} alt={product.name} />
                  <span className="premium-tag">{product.finish}</span>
                </div>
                <div className="product-info">
                  <h3 className="product-title">{product.name}</h3>
                  <p className="product-category text-grey">{product.category}</p>
                  <button className="btn btn-outline product-btn">Enquire Now</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        {filteredProducts.length === 0 && (
          <div className="no-results">
            <p className="body-lg text-grey">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
