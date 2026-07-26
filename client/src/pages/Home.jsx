import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Truck, ShieldCheck, RefreshCw, Clock } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import api from '../utils/api';

const categories = [
  { name: 'Running', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80', color: 'bg-blue-50' },
  { name: 'Sneakers', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', color: 'bg-red-50' },
  { name: 'Basketball', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80', color: 'bg-orange-50' },
  { name: 'Casual', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&q=80', color: 'bg-green-50' },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await api.get('/products/featured');
        setFeatured(data.products || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="page-enter">
      {/* ── HERO SECTION ── */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-gradient-hero">
        {/* Background elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl" />
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-md mb-6 border border-white">
                <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
                <span className="text-sm font-semibold text-primary">New Collection 2024</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-primary leading-[1.1] mb-6">
                Walk <span className="text-gradient">Beyond</span> <br />Limits.
              </h1>
              <p className="text-lg text-gray-700 mb-8 max-w-xl mx-auto lg:mx-0">
                Experience unparalleled comfort and style with our premium collection of footwear. Designed for those who demand excellence in every step.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Link to="/shop" className="btn-primary px-8 py-4 text-lg">
                  Shop Collection
                </Link>
                <Link to="/shop?category=Sneakers" className="btn-secondary px-8 py-4 text-lg bg-white/50 backdrop-blur-md border-white/50">
                  Explore Trending
                </Link>
              </div>
              
              {/* Stats */}
              <div className="flex items-center justify-center lg:justify-start gap-8 mt-12 pt-8 border-t border-white/30">
                <div>
                  <h4 className="text-3xl font-black text-primary">50k+</h4>
                  <p className="text-sm text-gray-600 font-medium">Happy Customers</p>
                </div>
                <div className="w-px h-12 bg-white/50" />
                <div>
                  <h4 className="text-3xl font-black text-primary">4.9</h4>
                  <div className="flex items-center gap-1 text-sm text-gray-600 font-medium">
                    <Star size={14} className="star-filled" fill="currentColor" /> Rating
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Image & Floating Cards */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[400px] lg:h-[600px] flex items-center justify-center"
            >
              {/* Main Shoe Image (using a reliable unsplash sneaker image) */}
              <motion.img 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80" 
                alt="Premium Sneaker" 
                className="w-full max-w-[500px] object-contain drop-shadow-2xl z-10 rotate-[-15deg]"
              />

              {/* Floating Card 1 */}
              <motion.div 
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="floating-card top-10 right-0 lg:right-10 z-20"
              >
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <Star size={16} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Top Rated</p>
                  <p className="font-bold">4.9/5</p>
                </div>
              </motion.div>

              {/* Floating Card 2 */}
              <motion.div 
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="floating-card bottom-20 left-0 lg:left-10 z-20"
              >
                <div className="w-8 h-8 rounded-full bg-brand-purple text-white flex items-center justify-center">
                  🔥
                </div>
                <div>
                  <p className="text-xs text-gray-500">Trending</p>
                  <p className="font-bold">Air Max Pro</p>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── FEATURES SECTION ── */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-12">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹999' },
              { icon: ShieldCheck, title: 'Secure Payment', desc: '100% secure checkout' },
              { icon: RefreshCw, title: 'Easy Returns', desc: '14 days return policy' },
              { icon: Clock, title: '24/7 Support', desc: 'Dedicated support' },
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-2xl bg-lavender-light text-brand-purple flex items-center justify-center mb-4 transition-transform group-hover:-translate-y-2">
                  <f.icon size={28} />
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{f.title}</h4>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES SECTION ── */}
      <section className="section bg-gray-50">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="section-subtitle">Explore our wide range of premium collections.</p>
            </div>
            <Link to="/shop" className="hidden sm:flex items-center gap-2 text-brand-purple font-semibold hover:text-brand-purple-light">
              View All <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <Link 
                key={i} 
                to={`/shop?category=${cat.name}`}
                className={`group relative h-80 rounded-3xl overflow-hidden ${cat.color} flex items-end p-6 hover-lift shadow-sm hover:shadow-card`}
              >
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply group-hover:scale-110 transition-transform duration-700"
                />
                <div className="relative z-10 w-full bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-sm flex items-center justify-between group-hover:bg-white transition-colors">
                  <h3 className="font-bold text-lg text-primary">{cat.name}</h3>
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center transform -rotate-45 group-hover:rotate-0 transition-transform">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Trending Now</h2>
            <p className="section-subtitle mx-auto">Discover the most loved shoes of the season.</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map(n => <div key={n} className="h-96 skeleton" />)}
            </div>
          ) : featured.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featured.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No featured products found.</p>
          )}

          <div className="text-center mt-12">
            <Link to="/shop" className="btn-secondary inline-flex px-10">
              Explore All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section className="py-16">
        <div className="container-custom">
          <div className="relative rounded-4xl overflow-hidden bg-primary py-16 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between">
            {/* Abstract Backgrounds */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple rounded-full blur-[100px] opacity-40 mix-blend-screen" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-peach-DEFAULT rounded-full blur-[100px] opacity-30 mix-blend-screen" />
            
            <div className="relative z-10 max-w-lg mb-8 md:mb-0 text-center md:text-left">
              <span className="badge-purple mb-4">Limited Time Offer</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                Get 20% Off On Your First Order!
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Use code <span className="font-mono bg-white/10 px-2 py-1 rounded text-white font-bold">WELCOME20</span> at checkout.
              </p>
              <Link to="/shop" className="btn-primary bg-white text-primary hover:bg-gray-100 px-8 py-4">
                Shop Now
              </Link>
            </div>

            <div className="relative z-10 w-full max-w-md">
              <img 
                src="https://images.unsplash.com/photo-1552346154-21d32810baa3?w=600&q=80" 
                alt="Promo Shoe" 
                className="w-full h-auto rounded-3xl shadow-2xl rotate-3"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
