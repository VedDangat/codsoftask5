import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Filter, ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';
import ProductCard from '../components/product/ProductCard';
import Loader from '../components/common/Loader';

const categoriesList = ['All', 'Running', 'Sneakers', 'Basketball', 'Casual', 'Training', 'Outdoor', 'Lifestyle', 'Sandals'];

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);

  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);

  const keyword = searchParams.get('keyword') || '';
  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'newest';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const queryParams = new URLSearchParams({
          page,
          limit: 12,
          ...(keyword && { keyword }),
          ...(category !== 'All' && { category }),
          ...(sort && { sort })
        }).toString();
        
        const { data } = await api.get(`/products?${queryParams}`);
        setProducts(data.products);
        setPages(data.pages);
        setTotal(data.total);
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
    window.scrollTo(0, 0);
  }, [keyword, category, sort, page]);

  const updateFilters = (key, value) => {
    const params = new URLSearchParams(location.search);
    if (value === 'All' || value === '') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    setPage(1); // Reset page on filter change
    navigate(`/shop?${params.toString()}`);
  };

  const sortOptions = [
    { label: 'Newest Arrivals', value: 'newest' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Customer Rating', value: 'rating' },
    { label: 'Popularity', value: 'popular' }
  ];

  return (
    <div className="page-enter bg-gray-50 min-h-screen pb-20">
      {/* ── HEADER & BREADCRUMB ── */}
      <div className="bg-white border-b border-gray-200 pt-8 pb-6">
        <div className="container-custom">
          <h1 className="text-4xl font-black text-primary mb-2">
            {keyword ? `Search: "${keyword}"` : category !== 'All' ? `${category} Shoes` : 'All Products'}
          </h1>
          <p className="text-gray-500">Showing {products.length} of {total} results</p>
        </div>
      </div>

      <div className="container-custom mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* ── MOBILE FILTER BAR ── */}
          <div className="lg:hidden flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm">
            <button onClick={() => setFilterOpen(true)} className="flex items-center gap-2 font-medium text-gray-700">
              <Filter size={18} /> Filters
            </button>
            <div className="relative">
              <button onClick={() => setSortOpen(!sortOpen)} className="flex items-center gap-2 font-medium text-gray-700">
                Sort By <ChevronDown size={18} />
              </button>
              {sortOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 z-20 py-2">
                  {sortOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => { updateFilters('sort', opt.value); setSortOpen(false); }}
                      className={`block w-full text-left px-4 py-2 text-sm ${sort === opt.value ? 'bg-lavender-light text-brand-purple font-semibold' : 'text-gray-700 hover:bg-gray-50'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ── SIDEBAR (DESKTOP + MOBILE SLIDE) ── */}
          <AnimatePresence>
            {(filterOpen || window.innerWidth >= 1024) && (
              <motion.div 
                initial={{ x: window.innerWidth >= 1024 ? 0 : -300, opacity: window.innerWidth >= 1024 ? 1 : 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl p-6 lg:static lg:w-1/4 lg:bg-transparent lg:shadow-none lg:p-0 overflow-y-auto lg:overflow-visible`}
              >
                <div className="flex items-center justify-between lg:hidden mb-6">
                  <h3 className="text-xl font-bold">Filters</h3>
                  <button onClick={() => setFilterOpen(false)} className="btn-icon"><X size={20} /></button>
                </div>

                <div className="space-y-8">
                  {/* Category Filter */}
                  <div className="bg-white lg:p-6 lg:rounded-3xl lg:shadow-sm">
                    <h4 className="font-bold text-lg mb-4">Categories</h4>
                    <ul className="space-y-2">
                      {categoriesList.map(cat => (
                        <li key={cat}>
                          <button
                            onClick={() => updateFilters('category', cat)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors ${category === cat ? 'bg-primary text-white font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
                          >
                            {cat}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Desktop Sort */}
                  <div className="hidden lg:block bg-white p-6 rounded-3xl shadow-sm">
                    <h4 className="font-bold text-lg mb-4">Sort By</h4>
                    <ul className="space-y-2">
                      {sortOptions.map(opt => (
                        <li key={opt.value}>
                          <button
                            onClick={() => updateFilters('sort', opt.value)}
                            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors ${sort === opt.value ? 'bg-lavender-light text-brand-purple font-semibold' : 'text-gray-600 hover:bg-gray-100'}`}
                          >
                            {opt.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {/* Mobile Overlay */}
          {filterOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setFilterOpen(false)} />}

          {/* ── PRODUCT GRID ── */}
          <div className="lg:w-3/4">
            {loading ? (
              <Loader />
            ) : error ? (
              <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-center font-medium">{error}</div>
            ) : products.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl text-center shadow-sm">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your search or filters.</p>
                <button onClick={() => navigate('/shop')} className="mt-6 btn-secondary">Clear All Filters</button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {pages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    {[...Array(pages).keys()].map(x => (
                      <button
                        key={x + 1}
                        onClick={() => setPage(x + 1)}
                        className={`w-10 h-10 rounded-xl font-bold transition-colors ${page === x + 1 ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-gray-200'}`}
                      >
                        {x + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Shop;
