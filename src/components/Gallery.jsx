import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import './Gallery.css';

const galleryImages = [
  { id: 1, src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80', category: 'Luxury Villas' },
  { id: 2, src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80', category: 'Indian Kitchens' },
  { id: 3, src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80', category: 'Living Rooms' },
  { id: 4, src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', category: 'Hotels' },
  { id: 5, src: 'https://images.unsplash.com/photo-1561049933-c799a77ceb88?auto=format&fit=crop&w=800&q=80', category: 'Mandirs' },
  { id: 6, src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80', category: 'Bathrooms' },
  { id: 7, src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80', category: 'Office Lobbies' },
  { id: 8, src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80', category: 'Commercial Buildings' },
  { id: 9, src: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80', category: 'Staircases' },
  { id: 10, src: 'https://images.unsplash.com/photo-1523413363574-c30aa1c2a516?auto=format&fit=crop&w=800&q=80', category: 'Wall Cladding' },
  { id: 11, src: 'https://images.unsplash.com/photo-1576013551627-c02034426569?auto=format&fit=crop&w=800&q=80', category: 'Swimming Pool Areas' },
  { id: 12, src: 'https://images.unsplash.com/photo-1507027581566-70e676159958?auto=format&fit=crop&w=800&q=80', category: 'Warehouse Stock' },
  { id: 13, src: 'https://images.unsplash.com/photo-1600566753086-00f18efc2297?auto=format&fit=crop&w=800&q=80', category: 'Showroom Display' },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <div className="text-center mb-xl">
          <h4 className="section-subtitle text-accent">Our Portfolio</h4>
          <h2 className="heading-lg">Project Gallery</h2>
        </div>
        
        <div className="masonry-grid">
          {galleryImages.map((img, index) => (
            <motion.div 
              key={img.id} 
              className="masonry-item"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              onClick={() => setSelectedImage(img.src)}
            >
              <img src={img.src} alt={img.category} loading="lazy" />
              <div className="masonry-overlay">
                <span>{img.category}</span>
                <Maximize2 size={24} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div 
              className="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <button className="lightbox-close" onClick={() => setSelectedImage(null)}>
                <X size={32} />
              </button>
              <motion.img 
                src={selectedImage} 
                alt="Enlarged project" 
                className="lightbox-img"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
