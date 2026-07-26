import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Star, Heart, Check, Minus, Plus, ShoppingCart, Truck, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../store/wishlistSlice';
import { getDiscountedPrice, formatDate } from '../utils/helpers';
import Loader from '../components/common/Loader';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [mainImage, setMainImage] = useState('');
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColour, setSelectedColour] = useState('');
  
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);

  const { isAuthenticated } = useSelector(state => state.auth);
  const isWishlisted = useSelector(selectIsWishlisted(id));

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/products/${id}`);
        setProduct(data.product);
        setMainImage(data.product.images[0]?.url);
        setSelectedSize(data.product.sizes?.[0] || '');
        setSelectedColour(data.product.colours?.[0] || '');
      } catch (err) {
        setError(err.response?.data?.message || 'Error fetching product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = () => {
    if (!isAuthenticated) return toast.info('Please login to add items to cart');
    dispatch(addToCart({
      productId: product._id,
      quantity: qty,
      size: selectedSize,
      colour: selectedColour
    }));
  };

  const handleWishlist = () => {
    if (!isAuthenticated) return toast.info('Please login to use wishlist');
    dispatch(toggleWishlist(product._id));
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return toast.info('Please login to write a review');
    try {
      setReviewLoading(true);
      await api.post(`/products/${id}/review`, { rating: reviewRating, comment: reviewComment });
      toast.success('Review submitted successfully!');
      setReviewComment('');
      // refresh product
      const { data } = await api.get(`/products/${id}`);
      setProduct(data.product);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <div className="text-center py-20 text-red-500 font-medium">{error}</div>;
  if (!product) return null;

  const discountedPrice = getDiscountedPrice(product.price, product.discount);

  return (
    <div className="page-enter bg-gray-50 min-h-screen py-8 pb-20">
      <div className="container-custom">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6 flex gap-2">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-primary">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate max-w-xs">{product.name}</span>
        </div>

        {/* ── PRODUCT TOP SECTION ── */}
        <div className="bg-white rounded-3xl shadow-sm p-6 lg:p-10 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            
            {/* Left: Images */}
            <div>
              <div className="relative aspect-square bg-gray-100 rounded-2xl mb-4 overflow-hidden flex items-center justify-center p-8">
                {product.discount > 0 && (
                  <div className="absolute top-6 left-6 badge-orange z-10 text-sm px-4 py-1">
                    {product.discount}% OFF
                  </div>
                )}
                <button
                  onClick={handleWishlist}
                  className={`absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-300 shadow-md
                    ${isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white text-gray-400 hover:text-red-500 hover:bg-red-50'}`}
                >
                  <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
                </button>
                
                <AnimatePresence mode="wait">
                  <motion.img
                    key={mainImage}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    src={mainImage || 'https://via.placeholder.com/600'}
                    alt={product.name}
                    className="w-full h-full object-contain drop-shadow-2xl mix-blend-multiply"
                  />
                </AnimatePresence>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                  {product.images.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setMainImage(img.url)}
                      className={`shrink-0 w-24 h-24 rounded-xl overflow-hidden bg-gray-100 border-2 transition-all p-2
                        ${mainImage === img.url ? 'border-primary shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img src={img.url} alt="thumbnail" className="w-full h-full object-contain mix-blend-multiply" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Details */}
            <div className="flex flex-col">
              <span className="text-brand-purple font-bold tracking-wider uppercase text-sm mb-2">{product.brand}</span>
              <h1 className="text-3xl lg:text-4xl font-black text-primary mb-4 leading-tight">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i >= Math.floor(product.rating) ? "text-gray-300" : ""} />
                  ))}
                </div>
                <span className="text-gray-500 font-medium">{product.rating} Rating ({product.numReviews} Reviews)</span>
              </div>

              <div className="flex items-end gap-3 mb-8">
                <span className="text-4xl font-black text-primary">₹{discountedPrice}</span>
                {product.discount > 0 && (
                  <span className="text-xl text-gray-400 line-through mb-1">₹{product.price}</span>
                )}
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed text-lg">{product.description}</p>

              <div className="w-full h-px bg-gray-100 mb-8" />

              {/* Options */}
              <div className="space-y-6 mb-10">
                {product.sizes && product.sizes.length > 0 && (
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-bold text-gray-900">Select Size</h4>
                      <button className="text-brand-purple text-sm font-medium hover:underline">Size Guide</button>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {product.sizes.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-12 h-12 rounded-xl border-2 font-bold transition-all
                            ${selectedSize === size ? 'border-primary bg-primary text-white' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {product.colours && product.colours.length > 0 && (
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">Select Colour: <span className="font-normal text-gray-600">{selectedColour}</span></h4>
                    <div className="flex flex-wrap gap-3">
                      {product.colours.map(colour => (
                        <button
                          key={colour}
                          onClick={() => setSelectedColour(colour)}
                          className={`px-4 py-2 rounded-xl border-2 font-medium transition-all
                            ${selectedColour === colour ? 'border-primary bg-primary text-white' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}
                        >
                          {colour}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center bg-gray-100 rounded-xl p-1 shrink-0 w-32 h-[52px]">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-full flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"><Minus size={18} /></button>
                  <span className="flex-1 text-center font-bold text-lg">{qty}</span>
                  <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="w-10 h-full flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"><Plus size={18} /></button>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 h-[52px] rounded-xl font-bold flex items-center justify-center gap-3 transition-all text-lg
                    ${product.stock > 0 ? 'bg-primary text-white hover:bg-brand-purple shadow-button' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                >
                  <ShoppingCart size={20} />
                  {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 bg-green-50 p-3 rounded-xl text-green-700">
                  <Check size={20} /> <span className="font-medium text-sm">{product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                </div>
                <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-xl text-blue-700">
                  <Truck size={20} /> <span className="font-medium text-sm">Free Delivery</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ── REVIEWS SECTION ── */}
        <div className="bg-white rounded-3xl shadow-sm p-6 lg:p-10">
          <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Reviews List */}
            <div className="lg:col-span-8 space-y-8">
              {product.reviews.length === 0 ? (
                <div className="text-gray-500 bg-gray-50 p-6 rounded-2xl">No reviews yet. Be the first to review!</div>
              ) : (
                product.reviews.map(review => (
                  <div key={review._id} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-purple flex items-center justify-center text-white font-bold">
                          {review.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{review.name}</p>
                          <p className="text-xs text-gray-500">{formatDate(review.createdAt)}</p>
                        </div>
                      </div>
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i >= review.rating ? "text-gray-300" : ""} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                  </div>
                ))
              )}
            </div>

            {/* Write Review */}
            <div className="lg:col-span-4">
              <div className="bg-gray-50 p-6 rounded-2xl">
                <h3 className="font-bold text-lg mb-4">Write a Review</h3>
                {isAuthenticated ? (
                  <form onSubmit={submitReview}>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                      <select 
                        value={reviewRating} 
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                        className="input-field py-2"
                      >
                        <option value="5">5 - Excellent</option>
                        <option value="4">4 - Very Good</option>
                        <option value="3">3 - Good</option>
                        <option value="2">2 - Fair</option>
                        <option value="1">1 - Poor</option>
                      </select>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                      <textarea 
                        required
                        rows="4"
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        className="input-field resize-none"
                        placeholder="What do you think about this product?"
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={reviewLoading}
                      className="w-full btn-primary py-3"
                    >
                      {reviewLoading ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </form>
                ) : (
                  <div className="text-center">
                    <p className="text-gray-600 mb-4">Please login to write a review</p>
                    <Link to={`/login?redirect=/product/${id}`} className="btn-secondary w-full text-center">Login</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
