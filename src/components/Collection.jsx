import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './Collection.css';

const categories = [
  { id: 1, name: 'Italian Marble', desc: 'Imported luxury marble for premium spaces.', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80' },
  { id: 2, name: 'Makrana Marble', desc: 'World-renowned pure white marble from Rajasthan.', image: 'https://images.unsplash.com/photo-1596395819057-e37f55a8516d?auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Katni Marble', desc: 'Elegant beige and distinct patterns for flooring.', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Morwad Marble', desc: 'Classic white marble with delicate green/grey figures.', image: 'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80' },
  { id: 5, name: 'Onyx Marble', desc: 'Translucent stone for stunning backlit applications.', image: 'https://images.unsplash.com/photo-1620245453008-6a378df7902d?auto=format&fit=crop&w=800&q=80' },
  { id: 6, name: 'White Marble', desc: 'Pristine white stones for a bright, expansive look.', image: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?auto=format&fit=crop&w=800&q=80' },
  { id: 7, name: 'Black Marble', desc: 'Bold and sophisticated dark marble varieties.', image: 'https://images.unsplash.com/photo-1585314020605-8c1bc81b315b?auto=format&fit=crop&w=800&q=80' },
  { id: 8, name: 'Granite', desc: 'Durable and rich stone perfect for countertops and exteriors.', image: 'https://images.unsplash.com/photo-1597816003295-88c93cc8f5a5?auto=format&fit=crop&w=800&q=80' },
  { id: 9, name: 'Quartz', desc: 'Engineered stone offering high durability and consistency.', image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80' },
  { id: 10, name: 'Outdoor Stone', desc: 'Rugged and slip-resistant stones for exterior paving.', image: 'https://images.unsplash.com/photo-1558223696-6e5a6efc4ff4?auto=format&fit=crop&w=800&q=80' },
  { id: 11, name: 'Designer Wall Tiles', desc: 'Artistic tiles to elevate your accent walls.', image: 'https://images.unsplash.com/photo-1523413363574-c30aa1c2a516?auto=format&fit=crop&w=800&q=80' },
  { id: 12, name: 'Floor Tiles', desc: 'Heavy-duty aesthetic tiles for residential and commercial spaces.', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80' },
  { id: 13, name: 'Bathroom Tiles', desc: 'Water-resistant, anti-skid tiles in beautiful designs.', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80' },
  { id: 14, name: 'Kitchen Tiles', desc: 'Heat-resistant and easy-to-clean tiles for backsplashes.', image: 'https://images.unsplash.com/photo-1556910103-1c02745a828?auto=format&fit=crop&w=800&q=80' },
];

const Collection = () => {
  return (
    <section className="section collection" id="collection">
      <div className="container">
        <div className="text-center mb-xl">
          <h4 className="section-subtitle text-accent">Our Products</h4>
          <h2 className="heading-lg">Premium Marble & Tile Collection</h2>
        </div>
        
        <div className="collection-grid">
          {categories.map((cat, index) => (
            <motion.div 
              key={cat.id} 
              className="product-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
            >
              <div className="product-img-wrapper img-zoom-container">
                <img src={cat.image} alt={cat.name} className="product-image" loading="lazy" />
              </div>
              <div className="product-info">
                <h3 className="product-name">{cat.name}</h3>
                <p className="product-desc">{cat.desc}</p>
                <button className="btn btn-outline product-btn">
                  View Details <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;
