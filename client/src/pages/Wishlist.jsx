import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { HeartCrack } from 'lucide-react';
import { fetchWishlist, toggleWishlist } from '../store/wishlistSlice';
import { addToCart } from '../store/cartSlice';
import Loader from '../components/common/Loader';
import { getDiscountedPrice } from '../utils/helpers';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

const Wishlist = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.wishlist);

  useEffect(() => {
    dispatch(fetchWishlist());
    window.scrollTo(0, 0);
  }, [dispatch]);

  const handleAddToCart = (product) => {
    dispatch(addToCart({
      productId: product._id,
      quantity: 1,
      size: product.sizes?.[0] || 'Default',
      colour: product.colours?.[0] || 'Default'
    }));
  };

  const handleRemove = (id) => {
    dispatch(toggleWishlist(id));
  };

  if (loading && items.length === 0) return <Loader />;

  return (
    <div className="bg-gray-50 min-h-screen py-10 pb-20">
      <div className="container-custom">
        <div className="flex items-center gap-3 mb-8">
          <h1 className="text-3xl font-black text-primary">My Wishlist</h1>
          <span className="w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center font-bold text-sm">
            {items.length}
          </span>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <HeartCrack size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">Your wishlist is empty</h3>
            <p className="text-gray-500 mb-6">Save your favorite items here and buy them later.</p>
            <Link to="/shop" className="btn-primary">Discover Products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map(product => {
              if (!product || typeof product === 'string') return null; // Handle unpopulated items gracefully
              const discountedPrice = getDiscountedPrice(product.price, product.discount);

              return (
                <motion.div 
                  key={product._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-3xl p-5 shadow-sm group hover:shadow-card transition-shadow"
                >
                  <div className="relative aspect-square bg-gray-50 rounded-2xl mb-4 overflow-hidden p-4">
                    <img 
                      src={product.images?.[0]?.url || 'https://via.placeholder.com/300'} 
                      alt={product.name} 
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                    />
                    <button 
                      onClick={() => handleRemove(product._id)}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                    >
                      <HeartCrack size={16} />
                    </button>
                  </div>
                  
                  <Link to={`/product/${product._id}`} className="block">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{product.brand}</span>
                    <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="font-bold text-primary">₹{discountedPrice}</span>
                      {product.discount > 0 && <span className="text-xs text-gray-400 line-through">₹{product.price}</span>}
                    </div>
                  </Link>
                  
                  <button 
                    onClick={() => handleAddToCart(product)}
                    disabled={product.stock === 0}
                    className={`w-full py-2.5 rounded-xl font-bold text-sm transition-colors ${product.stock > 0 ? 'bg-gray-100 text-gray-900 hover:bg-primary hover:text-white' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                  >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
