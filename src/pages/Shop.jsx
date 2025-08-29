import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../state/api.js';
import { sampleProducts } from '../data/sampleProducts';
import { ProductCard } from '../components/ProductCard';

const categories = ['All', 'Running', 'Training', 'Lifestyle', 'Basketball'];

export default function Shop() {
  const [items, setItems] = useState([]);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filterAndSortProducts = () => {
    let filtered = [...sampleProducts];

    // Search filter
    if (q) {
      const searchTerm = q.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm)
      );
    }

    // Category filter
    if (category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }

    // Price filter
    if (minPrice) {
      filtered = filtered.filter(p => p.price >= Number(minPrice));
    }
    if (maxPrice) {
      filtered = filtered.filter(p => p.price <= Number(maxPrice));
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'name': return a.title.localeCompare(b.title);
        default: return 0;
      }
    });

    setItems(filtered);
  };

  useEffect(filterAndSortProducts, [q, category, minPrice, maxPrice, sortBy]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-4xl font-bold mb-4">Shop Collection</h1>
        <p className="text-neutral-400">Discover our premium selection of sports shoes</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
        {/* Filters Sidebar */}
        <motion.aside 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="border border-neutral-800 rounded-xl p-6 h-fit sticky top-24 space-y-6"
        >
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Filters</h2>
            
            {/* Search */}
            <div className="space-y-2">
              <label className="text-sm text-neutral-400">Search</label>
              <input 
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3" 
                placeholder="Search products..." 
                value={q} 
                onChange={(e) => setQ(e.target.value)} 
              />
            </div>

            {/* Categories */}
            <div className="space-y-2">
              <label className="text-sm text-neutral-400">Category</label>
              <select 
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3"
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div className="space-y-2">
              <label className="text-sm text-neutral-400">Price Range</label>
              <div className="flex gap-2">
                <input 
                  className="bg-neutral-900 border border-neutral-800 rounded-lg p-3 w-1/2" 
                  placeholder="Min $" 
                  type="number"
                  value={minPrice} 
                  onChange={(e) => setMinPrice(e.target.value)} 
                />
                <input 
                  className="bg-neutral-900 border border-neutral-800 rounded-lg p-3 w-1/2" 
                  placeholder="Max $" 
                  type="number"
                  value={maxPrice} 
                  onChange={(e) => setMaxPrice(e.target.value)} 
                />
              </div>
            </div>

            {/* Sort By */}
            <div className="space-y-2">
              <label className="text-sm text-neutral-400">Sort By</label>
              <select 
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg p-3"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name</option>
              </select>
            </div>
          </div>
        </motion.aside>

        {/* Products Grid */}
        <motion.section 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((product) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Link to={`/product/${product._id}`}>
                <ProductCard product={product} />
              </Link>
            </motion.div>
          ))}

          {/* No Products Found */}
          {items.length === 0 && (
            <div className="col-span-full text-center py-16">
              <h3 className="text-2xl font-semibold mb-2">No Products Found</h3>
              <p className="text-neutral-400">Try adjusting your filters</p>
            </div>
          )}
        </motion.section>
      </div>
    </div>
  );
}
