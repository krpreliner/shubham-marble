import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import './Gallery.css';

const galleryImages = [
  { id: 1, src: '/images/hero_bg_1783332525791.png', category: 'Lobby' },
  { id: 2, src: '/images/project_hotel_lobby_1783332586103.png', category: 'Hotel' },
  { id: 3, src: '/images/project_living_room_1783332597724.png', category: 'Living Room' },
  { id: 4, src: '/images/project_bathroom_1783332558947.png', category: 'Bathroom' },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="section gallery section-dark" id="gallery">
      <div className="container">
        <div className="text-center mb-xl">
          <h4 className="section-subtitle text-accent">Inspiration</h4>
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
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedImage(img.src)}
            >
              <img src={img.src} alt={img.category} />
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
