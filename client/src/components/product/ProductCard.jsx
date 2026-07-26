import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../../store/wishlistSlice';
import { getDiscountedPrice } from '../../utils/helpers';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const isWishlisted = useSelector(selectIsWishlisted(product._id));
  const { isAuthenticated } = useSelector((s) => s.auth);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info('Please login to add to cart');
      return;
    }
    dispatch(addToCart({
      productId: product._id,
      quantity: 1,
      size: product.sizes?.[0] || 'Default',
      colour: product.colours?.[0] || 'Default'
    }));
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info('Please login to add to wishlist');
      return;
    }
    dispatch(toggleWishlist(product._id));
  };

  const discountedPrice = getDiscountedPrice(product.price, product.discount);

  return (
    <Link to={`/product/${product._id}`} className="product-card group block">
      {/* Image Container */}
      <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden p-6 flex items-center justify-center">
        {product.discount > 0 && (
          <div className="absolute top-4 left-4 badge-orange z-10">
            {product.discount}% OFF
          </div>
        )}
        <button
          onClick={handleWishlist}
          className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center z-10 transition-all duration-300 shadow-sm
            ${isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        <img
          src={product.images?.[0]?.url || 'https://via.placeholder.com/400?text=No+Image'}
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-xl"
        />

        {/* Hover Actions */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-3 rounded-xl font-semibold shadow-lg transition-all duration-300
              ${product.stock > 0 
                ? 'bg-black text-white hover:bg-brand-purple hover:shadow-button' 
                : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}
          >
            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold tracking-wider text-gray-400 uppercase">{product.brand}</span>
          <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg">
            <Star size={12} className="star-filled" fill="currentColor" />
            <span className="text-xs font-semibold text-gray-700">{product.rating}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-3">{product.category}</p>
        
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900">₹{discountedPrice}</span>
          {product.discount > 0 && (
            <span className="text-sm text-gray-400 line-through">₹{product.price}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
