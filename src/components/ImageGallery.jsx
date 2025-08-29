import React from 'react';
import { motion } from 'framer-motion';

export default function ImageGallery({ images }) {
  const [selected, setSelected] = React.useState(0);

  return (
    <div className="space-y-4">
      <motion.div 
        key={selected}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="aspect-square rounded-xl overflow-hidden border border-neutral-800"
      >
        <img 
          src={images[selected]} 
          alt="Product"
          className="w-full h-full object-cover hover:scale-105 transition duration-500"
        />
      </motion.div>
      
      <div className="grid grid-cols-4 gap-4">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setSelected(idx)}
            className={`aspect-square rounded-lg overflow-hidden border-2 transition ${
              idx === selected ? 'border-brand' : 'border-transparent hover:border-neutral-700'
            }`}
          >
            <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ImageGrid({ images, aspectRatio = "square" }) {
  const aspects = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]"
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((img, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className={`group relative overflow-hidden rounded-xl border border-neutral-800 ${aspects[aspectRatio]}`}
        >
          <img 
            src={img} 
            alt=""
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>
      ))}
    </div>
  );
}
