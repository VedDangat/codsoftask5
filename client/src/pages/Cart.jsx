import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, Plus, Minus, ArrowRight, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import { updateCartItem, removeFromCart, applyCoupon, removeCoupon, selectCartTotal, selectCartItemCount } from '../store/cartSlice';
import { getDiscountedPrice } from '../utils/helpers';
import Loader from '../components/common/Loader';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');

  const { items, coupon, discountAmount, loading } = useSelector(state => state.cart);
  const cartTotal = useSelector(selectCartTotal);
  const cartItemCount = useSelector(selectCartItemCount);

  const handleUpdateQuantity = (itemId, currentQty, amount, stock) => {
    const newQty = currentQty + amount;
    if (newQty > 0 && newQty <= stock) {
      dispatch(updateCartItem({ itemId, quantity: newQty }));
    }
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    dispatch(applyCoupon({ code: couponCode, orderAmount: cartTotal }));
  };

  if (loading && items.length === 0) return <Loader />;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-12 px-4 text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
          <span className="text-4xl">🛒</span>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Discover our premium collection.</p>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  const shipping = cartTotal >= 999 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18); // 18% GST estimate
  const finalTotal = Math.round(cartTotal + shipping + tax - discountAmount);

  return (
    <div className="bg-gray-50 min-h-screen py-10 pb-20">
      <div className="container-custom">
        <h1 className="text-3xl font-black text-primary mb-8">Shopping Cart <span className="text-gray-400 font-medium text-lg">({cartItemCount} items)</span></h1>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm">
              <div className="hidden sm:grid grid-cols-12 gap-4 pb-4 border-b border-gray-100 text-sm font-bold text-gray-500 uppercase tracking-wider">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
                <div className="col-span-1 text-right"></div>
              </div>

              <div className="divide-y divide-gray-100">
                {items.map(item => {
                  if (!item.product) return null;
                  const discountedPrice = getDiscountedPrice(item.product.price, item.product.discount);
                  
                  return (
                    <motion.div 
                      key={item._id} 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="py-6 flex flex-col sm:grid sm:grid-cols-12 gap-6 items-center"
                    >
                      {/* Product Info */}
                      <div className="col-span-6 flex gap-4 w-full">
                        <Link to={`/product/${item.product._id}`} className="w-24 h-24 bg-gray-50 rounded-2xl p-2 shrink-0 border border-gray-100 hover:border-brand-purple transition-colors">
                          <img src={item.product.images[0]?.url} alt={item.product.name} className="w-full h-full object-contain mix-blend-multiply" />
                        </Link>
                        <div className="flex flex-col justify-center">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.product.brand}</span>
                          <Link to={`/product/${item.product._id}`} className="font-bold text-gray-900 hover:text-brand-purple line-clamp-1">{item.product.name}</Link>
                          <div className="text-sm text-gray-500 mt-1 flex flex-wrap gap-2">
                            <span>Size: <span className="font-semibold text-gray-900">{item.size}</span></span>
                            {item.colour && <span className="border-l border-gray-300 pl-2">Colour: <span className="font-semibold text-gray-900">{item.colour}</span></span>}
                          </div>
                          <div className="text-brand-purple font-bold mt-2 sm:hidden">₹{discountedPrice}</div>
                        </div>
                      </div>

                      {/* Quantity */}
                      <div className="col-span-3 flex justify-center w-full sm:w-auto border-y sm:border-0 border-gray-100 py-3 sm:py-0">
                        <div className="flex items-center bg-gray-50 rounded-xl p-1 w-32">
                          <button 
                            onClick={() => handleUpdateQuantity(item._id, item.quantity, -1, item.product.stock)} 
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                          ><Minus size={16} /></button>
                          <span className="flex-1 text-center font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => handleUpdateQuantity(item._id, item.quantity, 1, item.product.stock)} 
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
                          ><Plus size={16} /></button>
                        </div>
                      </div>

                      {/* Total */}
                      <div className="col-span-2 text-right hidden sm:block font-bold text-lg">
                        ₹{discountedPrice * item.quantity}
                      </div>

                      {/* Remove */}
                      <div className="col-span-1 text-right w-full sm:w-auto flex justify-end">
                        <button 
                          onClick={() => dispatch(removeFromCart(item._id))}
                          className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[400px]">
            <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm sticky top-28">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              
              <div className="space-y-4 text-gray-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-gray-900">{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (18%)</span>
                  <span className="font-semibold text-gray-900">₹{tax}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount ({coupon?.code})</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-100 pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-lg font-bold">Total</span>
                  <div className="text-right">
                    <span className="text-3xl font-black text-primary block leading-none mb-1">₹{finalTotal}</span>
                    <span className="text-xs text-gray-400">Includes all taxes</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full btn-primary py-4 text-lg mb-6 group flex items-center justify-between px-6"
              >
                Proceed to Checkout
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Coupon Box */}
              <div className="bg-gray-50 rounded-2xl p-4">
                <h4 className="font-bold text-sm text-gray-700 mb-3 flex items-center gap-2"><Tag size={16} /> Promo Code</h4>
                {coupon ? (
                  <div className="flex items-center justify-between bg-green-50 text-green-700 px-4 py-3 rounded-xl border border-green-200">
                    <div className="font-bold">{coupon.code}</div>
                    <button onClick={() => dispatch(removeCoupon())} className="text-sm font-medium hover:underline">Remove</button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Enter code" 
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="input-field py-2 text-sm uppercase flex-1"
                    />
                    <button type="submit" className="btn-secondary py-2 px-4 text-sm whitespace-nowrap bg-white">Apply</button>
                  </form>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
