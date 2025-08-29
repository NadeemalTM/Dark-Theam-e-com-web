import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../lib/api.js';
import { useCart } from '../state/CartContext.jsx';
import { sampleProducts } from '../data/sampleProducts';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState('');
  const { add } = useCart();

  useEffect(() => {
    // Try to get from API first, fallback to sample data
    api.get(`/products/${id}`)
      .then(r => {
        setProduct(r.data);
        setMainImage(r.data.images[0]);
        setSelectedColor(r.data.colors?.[0]);
        setSelectedSize(r.data.sizes?.[0]);
      })
      .catch(() => {
        // Fallback to sample data
        const found = sampleProducts.find(p => p._id === id);
        if (found) {
          setProduct(found);
          setMainImage(found.images[0]);
          setSelectedColor(found.colors[0]);
          setSelectedSize(found.sizes[0]);
        }
      });
  }, [id]);

  if (!product) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand"></div>
    </div>
  );
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          {/* Main Image */}
          <div className="aspect-square rounded-2xl overflow-hidden bg-neutral-900/50 border border-neutral-800">
            <motion.img
              key={mainImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={mainImage}
              alt={product.title}
              className="w-full h-full object-contain p-8"
            />
          </div>

          {/* Thumbnail Images */}
          <div className="flex gap-4">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setMainImage(img)}
                className={`relative rounded-lg overflow-hidden w-20 h-20 bg-neutral-900/50 border border-neutral-800
                  ${mainImage === img ? 'ring-2 ring-brand' : 'hover:opacity-80'}`}
              >
                <img
                  src={img}
                  alt={`${product.title} view ${idx + 1}`}
                  className="w-full h-full object-contain p-2"
                />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
            <div className="text-neutral-400 mb-2">{product.category}</div>
            <p className="text-2xl text-brand">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-neutral-400">{product.description}</p>

          {/* Features */}
          {product.features && (
            <div>
              <h3 className="font-semibold mb-2">Features</h3>
              <ul className="list-disc list-inside text-neutral-400 space-y-1">
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Size Selection */}
          {product.sizes && (
            <div className="space-y-2">
              <label className="block font-semibold">Select Size</label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border transition-colors
                      ${selectedSize === size 
                        ? 'border-brand text-brand' 
                        : 'border-neutral-800 hover:border-neutral-700'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selection */}
          {product.colors && (
            <div className="space-y-2">
              <label className="block font-semibold">Select Color</label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-transform
                      ${selectedColor === color 
                        ? 'border-brand scale-110' 
                        : 'border-neutral-800'}`}
                    title={color}
                  >
                    <span className="sr-only">{color}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="space-y-2">
            <label className="block font-semibold">Quantity</label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-lg border border-neutral-800 flex items-center justify-center hover:bg-neutral-800"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 text-center bg-neutral-900 border border-neutral-800 rounded-lg p-2"
              />
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 rounded-lg border border-neutral-800 flex items-center justify-center hover:bg-neutral-800"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={() => add(product, quantity)}
            className="w-full py-3 px-6 bg-brand text-neutral-900 rounded-xl font-semibold
                     hover:bg-brand-dark transition-colors disabled:opacity-50"
            disabled={!selectedSize || !selectedColor}
          >
            Add to Cart
          </button>

          {/* Additional Info */}
          <div className="pt-6 border-t border-neutral-800">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-neutral-400">Category:</span>
                <span className="ml-2">{product.category}</span>
              </div>
              <div>
                <span className="text-neutral-400">SKU:</span>
                <span className="ml-2">{product._id}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
