import React from 'react';
import { motion } from 'framer-motion';

export function ProductCard({ product, className = '' }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className={`group relative ${className}`}
    >
      <div className="relative aspect-square bg-neutral-900/50 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-neutral-900/0 to-neutral-900/80" />
        <img 
          src={product.images[0]} 
          alt={product.title}
          className="w-full h-full object-contain p-6 transition duration-700 group-hover:scale-110 group-hover:rotate-12"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex gap-2">
            {product.colors.slice(0, 3).map((color) => (
              <div 
                key={color} 
                className="w-6 h-6 rounded-full border-2 border-white/20 bg-neutral-800 
                         hover:border-brand transition-colors cursor-pointer"
                title={color}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-1">
        <h3 className="font-semibold text-lg group-hover:text-brand transition-colors">
          {product.title}
        </h3>
        <p className="text-brand">${product.price}</p>
      </div>
    </motion.div>
  );
}
