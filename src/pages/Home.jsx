import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { api } from '../state/api.js';
import { sampleProducts } from '../data/sampleProducts.js';
import { ImageSlider } from '../components/ImageSlider';
import { ProductCard } from '../components/ProductCard';
import { Carousel } from '../components/Carousel';
import { SizeGuide } from '../components/SizeGuide';
import '../styles/animations.css';
import shopBanner from '../img/shopbanner.png';
import shoesBack from '../img/shoesback.png';
import img2 from '../img/2.png';
import img4 from '../img/4.png';
import img7 from '../img/7.png';
import img1 from '../img/1.png';
import img8 from '../img/8.png';
import shoe1 from '../img/shoe1.png';
import shoe2 from '../img/shoe2.png';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const categories = [
  { name: 'Running', description: 'High-performance running shoes', image: img2 },
  { name: 'Training', description: 'Versatile training footwear', image: img4 },
  { name: 'Lifestyle', description: 'Stylish everyday comfort', image: img7 }
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [category, setCategory] = useState('all');
  const [isSizeGuideOpen, setSizeGuideOpen] = useState(false);

  const heroSlides = [
    { image: shopBanner, alt: 'Premium sports shoes collection' },
    { image: shoesBack, alt: 'Trendy sports shoes' },
    { image: img1, alt: 'Classic sport shoes' }
  ];

  useEffect(() => {
    setFeatured(sampleProducts);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="space-y-24">
      {/* Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-40 left-10 w-64 h-64 bg-brand opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute top-20 right-20 w-96 h-96 bg-purple-600 opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-10 w-64 h-64 bg-brand opacity-5 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative h-[80vh] overflow-hidden rounded-2xl border border-neutral-800"
      >
        <ImageSlider 
          images={heroSlides}
          currentIndex={currentSlide}
          setCurrentIndex={setCurrentSlide}
        />
        <div className="absolute inset-0 p-12 flex flex-col justify-center max-w-4xl">
          <motion.div variants={stagger} initial="initial" animate="animate">
            <motion.h1 
              variants={fadeIn} 
              className="text-6xl font-extrabold leading-tight"
            >
              Step Into <span className="text-brand">Innovation</span>
            </motion.h1>
            <motion.p 
              variants={fadeIn} 
              className="mt-6 text-xl text-neutral-300 max-w-2xl"
            >
              Premium sports shoes engineered for maximum performance and style.
              Experience next-level comfort and support with every step.
            </motion.p>
            <motion.div variants={fadeIn} className="mt-8 space-x-4">
              <Link 
                to="/shop" 
                className="inline-flex items-center justify-center rounded-md bg-brand px-6 py-3 font-semibold text-neutral-900 hover:bg-brand-dark transition"
              >
                Shop Collection
              </Link>
              <Link 
                to="/about" 
                className="inline-flex items-center justify-center rounded-md border border-neutral-700 px-6 py-3 font-semibold hover:bg-neutral-800/50 transition"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Categories */}
      <section className="py-16">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="space-y-8"
        >
          <motion.h2 variants={fadeIn} className="text-3xl font-bold text-center mb-12">
            Shop by Category
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <motion.div 
                key={cat.name}
                variants={fadeIn}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <Link to={`/shop?category=${cat.name.toLowerCase()}`}>
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-900">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <img 
                      src={cat.image} 
                      alt={cat.name}
                      className="w-full h-full object-contain p-8 transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 p-8 flex flex-col justify-end">
                      <h3 className="text-2xl font-bold">{cat.name}</h3>
                      <p className="text-neutral-300 mt-2">{cat.description}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <motion.div 
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={stagger}
          className="space-y-12"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <motion.h2 variants={fadeIn} className="text-3xl font-bold">
              Featured Products
            </motion.h2>
            <motion.div variants={fadeIn} className="flex items-center gap-4">
              {['all', 'new', 'trending', 'best sellers'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition
                    ${category === cat 
                      ? 'bg-brand text-neutral-900' 
                      : 'hover:bg-neutral-800'
                    }`}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </motion.div>
          </div>
          
          <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((product) => (
              <motion.div key={product._id} variants={fadeIn}>
                <Link to={`/product/${product._id}`}>
                  <ProductCard product={product} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={stagger}
        className="py-24"
      >
        <div className="text-center mb-16">
          <motion.h2 variants={fadeIn} className="text-4xl font-bold mb-4">
            Why Choose Our Shoes
          </motion.h2>
          <motion.p variants={fadeIn} className="text-neutral-400">
            Experience the perfect blend of style, comfort, and innovation
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            variants={fadeIn}
            className="relative p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800"
          >
            <div className="mb-4">
              <img src={img2} alt="Premium Quality" className="w-16 h-16 object-contain" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
            <p className="text-neutral-400">Crafted with the finest materials for lasting durability</p>
          </motion.div>
          <motion.div
            variants={fadeIn}
            className="relative p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800"
          >
            <div className="mb-4">
              <img src={img4} alt="Superior Comfort" className="w-16 h-16 object-contain" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Superior Comfort</h3>
            <p className="text-neutral-400">Engineered for all-day comfort and support</p>
          </motion.div>
          <motion.div
            variants={fadeIn}
            className="relative p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800"
          >
            <div className="mb-4">
              <img src={img8} alt="Innovative Design" className="w-16 h-16 object-contain" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Innovative Design</h3>
            <p className="text-neutral-400">Cutting-edge technology meets contemporary style</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Trending Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={stagger}
        className="py-24"
      >
        <motion.div variants={fadeIn} className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Trending Now</h2>
            <p className="text-neutral-400">Discover what's hot this season</p>
          </div>
          <button 
            onClick={() => setSizeGuideOpen(true)}
            className="px-6 py-2 border border-neutral-700 rounded-full hover:bg-neutral-800 transition"
          >
            Size Guide
          </button>
        </motion.div>

        <motion.div variants={fadeIn} className="h-[500px]">
          <Carousel
            items={[
              {
                title: "Summer Collection",
                description: "Light and breathable designs for warm days",
                image: shoe1,
                accent: "bg-orange-500"
              },
              {
                title: "Sport Performance",
                description: "Engineered for maximum athletic achievement",
                image: img4,
                accent: "bg-blue-500"
              },
              {
                title: "Street Style",
                description: "Urban designs for everyday fashion",
                image: shoe2,
                accent: "bg-purple-500"
              }
            ]}
            renderItem={(item) => (
              <div className="w-screen max-w-[1200px] px-4">
                <div className="relative h-[500px] rounded-2xl overflow-hidden bg-neutral-900">
                  <div className={`absolute inset-0 ${item.accent} opacity-10 blur-3xl`} />
                  <div className="absolute inset-0 flex items-center justify-between p-12">
                    <div className="max-w-lg">
                      <h3 className="text-4xl font-bold mb-4">{item.title}</h3>
                      <p className="text-xl text-neutral-300 mb-8">{item.description}</p>
                      <Link 
                        to="/shop" 
                        className="inline-flex items-center justify-center px-8 py-3 rounded-full
                                 bg-white text-neutral-900 font-semibold hover:bg-neutral-200 transition"
                      >
                        Shop Now
                      </Link>
                    </div>
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-[600px] h-[600px] object-contain transform -rotate-12 hover:rotate-0 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            )}
          />
        </motion.div>
      </motion.section>

      {/* Size Guide */}
      <SizeGuide isOpen={isSizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      {/* Stats Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={stagger}
        className="py-24"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <motion.div 
            variants={fadeIn}
            className="text-center p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800"
          >
            <div className="text-4xl font-bold text-brand mb-2">50k+</div>
            <div className="text-neutral-400">Happy Customers</div>
          </motion.div>
          <motion.div 
            variants={fadeIn}
            className="text-center p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800"
          >
            <div className="text-4xl font-bold text-brand mb-2">300+</div>
            <div className="text-neutral-400">Shoe Models</div>
          </motion.div>
          <motion.div 
            variants={fadeIn}
            className="text-center p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800"
          >
            <div className="text-4xl font-bold text-brand mb-2">95%</div>
            <div className="text-neutral-400">Positive Reviews</div>
          </motion.div>
          <motion.div 
            variants={fadeIn}
            className="text-center p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800"
          >
            <div className="text-4xl font-bold text-brand mb-2">24/7</div>
            <div className="text-neutral-400">Customer Support</div>
          </motion.div>
        </div>
      </motion.section>

      {/* Newsletter */}
      <motion.section 
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={stagger}
        className="relative rounded-2xl overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-brand via-purple-600 to-brand animate-gradient" />
        </div>
        <div className="relative py-20 px-8 text-center max-w-2xl mx-auto">
          <motion.h2 variants={fadeIn} className="text-4xl font-bold">
            Join Our Community
          </motion.h2>
          <motion.p variants={fadeIn} className="mt-4 text-neutral-300">
            Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
          </motion.p>
          <motion.form variants={fadeIn} className="mt-8 flex gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 bg-neutral-800/50 border border-neutral-700 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand"
            />
            <button className="px-6 py-2 bg-brand text-neutral-900 rounded-md font-semibold hover:bg-brand-dark transition">
              Subscribe
            </button>
          </motion.form>
        </div>
      </motion.section>
    </div>
  );
}
