import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { CheckCircle, CreditCard, Wallet, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import api from '../utils/api';
import { selectCartTotal, clearCart } from '../store/cartSlice';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items, coupon, discountAmount } = useSelector(state => state.cart);
  const cartTotal = useSelector(selectCartTotal);
  const { user } = useSelector(state => state.auth);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Shipping details
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India'
  });

  // Pre-fill if user has addresses
  useEffect(() => {
    if (user?.addresses?.length > 0) {
      const def = user.addresses.find(a => a.isDefault) || user.addresses[0];
      setAddress({
        fullName: def.fullName || user.name,
        phone: def.phone || user.phone,
        addressLine1: def.addressLine1 || '',
        addressLine2: def.addressLine2 || '',
        city: def.city || '',
        state: def.state || '',
        pincode: def.pincode || '',
        country: def.country || 'India'
      });
    }
  }, [user]);

  const [paymentMethod, setPaymentMethod] = useState('Razorpay');

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-12 px-4 text-center">
        <AlertCircle size={64} className="text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">No items to checkout</h2>
        <button onClick={() => navigate('/shop')} className="btn-primary">Return to Shop</button>
      </div>
    );
  }

  const shipping = cartTotal >= 999 ? 0 : 99;
  const tax = Math.round(cartTotal * 0.18);
  const finalTotal = Math.round(cartTotal + shipping + tax - discountAmount);

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePayment = async () => {
    try {
      setLoading(true);
      
      if (paymentMethod === 'Razorpay') {
        // 1. Get Razorpay Key
        const { data: keyData } = await api.get('/payment/razorpay/key');
        
        // 2. Create Razorpay Order
        const { data: orderData } = await api.post('/payment/razorpay/create-order', { amount: finalTotal });
        
        // 3. Open Razorpay Widget
        const options = {
          key: keyData.key,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "OFOWEN",
          description: "Premium Footwear Payment",
          order_id: orderData.orderId,
          handler: async function (response) {
            try {
              // 4. Verify Payment
              await api.post('/payment/razorpay/verify', response);
              
              // 5. Create Order in our DB
              await createBackendOrder(response);
            } catch (err) {
              toast.error('Payment verification failed');
            }
          },
          prefill: {
            name: user.name,
            email: user.email,
            contact: address.phone
          },
          theme: { color: "#111111" }
        };
        
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', function () {
          toast.error('Payment failed or cancelled');
          setLoading(false);
        });
        rzp.open();
      } else if (paymentMethod === 'COD') {
        await createBackendOrder(null);
      } else {
        toast.info('Stripe integration pending...');
        setLoading(false);
      }
    } catch (error) {
      toast.error('Something went wrong. Try again.');
      setLoading(false);
    }
  };

  const createBackendOrder = async (paymentResult) => {
    try {
      const orderData = {
        shippingAddress: address,
        paymentMethod,
        couponCode: coupon?.code || ''
      };

      const { data } = await api.post('/orders', orderData);
      
      // If paid online, update to paid immediately
      if (paymentResult && paymentMethod !== 'COD') {
        await api.put(`/orders/${data.order._id}/pay`, {
          id: paymentResult.razorpay_payment_id,
          status: 'Success',
          update_time: new Date().toISOString(),
          email_address: user.email
        });
      }

      dispatch(clearCart());
      toast.success('Order placed successfully! 🎉');
      navigate(`/orders/${data.order._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create order');
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 pb-20">
      <div className="container-custom max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Main Checkout Area */}
          <div className="flex-1 space-y-8">
            
            {/* Step Indicators */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary font-bold' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200'}`}>1</div>
                Shipping
              </div>
              <div className={`h-px w-12 ${step >= 2 ? 'bg-primary' : 'bg-gray-200'}`} />
              <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary font-bold' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200'}`}>2</div>
                Payment
              </div>
            </div>

            {/* Step 1: Shipping */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 shadow-sm">
                <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
                <form onSubmit={handleAddressSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input required type="text" className="input-field" value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input required type="text" className="input-field" value={address.phone} onChange={e => setAddress({...address, phone: e.target.value})} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 1</label>
                    <input required type="text" className="input-field" value={address.addressLine1} onChange={e => setAddress({...address, addressLine1: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address Line 2 (Optional)</label>
                    <input type="text" className="input-field" value={address.addressLine2} onChange={e => setAddress({...address, addressLine2: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                      <input required type="text" className="input-field" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                      <input required type="text" className="input-field" value={address.state} onChange={e => setAddress({...address, state: e.target.value})} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                      <input required type="text" className="input-field" value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} />
                    </div>
                  </div>
                  <button type="submit" className="w-full btn-primary py-4 mt-6">Continue to Payment</button>
                </form>
              </motion.div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-3xl p-8 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Payment Method</h2>
                  <button onClick={() => setStep(1)} className="text-sm font-medium text-brand-purple hover:underline">Edit Shipping</button>
                </div>
                
                <div className="space-y-4">
                  <label className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'Razorpay' ? 'border-primary bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'Razorpay'} onChange={() => setPaymentMethod('Razorpay')} className="w-5 h-5 text-primary focus:ring-primary" />
                    <CreditCard className={paymentMethod === 'Razorpay' ? 'text-primary' : 'text-gray-400'} size={24} />
                    <div>
                      <p className="font-bold text-gray-900">Razorpay (Cards, UPI, NetBanking)</p>
                      <p className="text-sm text-gray-500">Secure online payment via Razorpay</p>
                    </div>
                  </label>

                  <label className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'Stripe' ? 'border-primary bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'Stripe'} onChange={() => setPaymentMethod('Stripe')} className="w-5 h-5 text-primary focus:ring-primary" />
                    <CreditCard className={paymentMethod === 'Stripe' ? 'text-primary' : 'text-gray-400'} size={24} />
                    <div>
                      <p className="font-bold text-gray-900">Stripe (International Credit Cards)</p>
                      <p className="text-sm text-gray-500">Secure online payment via Stripe</p>
                    </div>
                  </label>

                  <label className={`flex items-center gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'COD' ? 'border-primary bg-gray-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <input type="radio" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="w-5 h-5 text-primary focus:ring-primary" />
                    <Wallet className={paymentMethod === 'COD' ? 'text-primary' : 'text-gray-400'} size={24} />
                    <div>
                      <p className="font-bold text-gray-900">Cash on Delivery (COD)</p>
                      <p className="text-sm text-gray-500">Pay when your order arrives</p>
                    </div>
                  </label>
                </div>

                <button 
                  onClick={handlePayment} 
                  disabled={loading}
                  className={`w-full btn-primary py-4 mt-8 flex items-center justify-center gap-3 ${loading ? 'opacity-70' : ''}`}
                >
                  {loading ? 'Processing...' : (
                    <>
                      <CheckCircle size={20} />
                      Pay ₹{finalTotal} securely
                    </>
                  )}
                </button>
              </motion.div>
            )}

          </div>

          {/* Sidebar Summary */}
          <div className="w-full lg:w-[380px]">
            <div className="bg-white rounded-3xl p-6 shadow-sm sticky top-28">
              <h3 className="text-lg font-bold mb-4 pb-4 border-b border-gray-100">Order Summary ({items.length} items)</h3>
              
              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto no-scrollbar">
                {items.map(item => (
                  <div key={item._id} className="flex gap-4">
                    <img src={item.product?.images[0]?.url} alt="" className="w-16 h-16 bg-gray-50 rounded-xl object-contain mix-blend-multiply border border-gray-100" />
                    <div>
                      <p className="font-semibold text-sm text-gray-900 line-clamp-1">{item.product?.name}</p>
                      <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity} | {item.size}</p>
                      <p className="text-sm font-bold mt-1">₹{getDiscountedPrice(item.product?.price, item.product?.discount) * item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-100">
                <div className="flex justify-between"><span>Subtotal</span><span className="font-medium text-gray-900">₹{cartTotal}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className="font-medium text-gray-900">{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
                <div className="flex justify-between"><span>Tax (18%)</span><span className="font-medium text-gray-900">₹{tax}</span></div>
                {discountAmount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-₹{discountAmount}</span></div>}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-base font-bold">Total to Pay</span>
                <span className="text-2xl font-black text-primary">₹{finalTotal}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;
