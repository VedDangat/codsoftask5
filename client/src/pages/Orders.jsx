import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, Truck, CheckCircle, Clock, ChevronRight } from 'lucide-react';
import api from '../utils/api';
import Loader from '../components/common/Loader';
import { formatDate } from '../utils/helpers';

const Orders = () => {
  const { id } = useParams();
  const [orders, setOrders] = useState([]);
  const [orderDetail, setOrderDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        if (id) {
          const { data } = await api.get(`/orders/${id}`);
          setOrderDetail(data.order);
        } else {
          const { data } = await api.get('/orders/myorders');
          setOrders(data.orders);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <Loader />;

  // ── ORDER DETAILS VIEW ──
  if (id && orderDetail) {
    const { orderItems, shippingAddress, paymentMethod, isPaid, isDelivered, totalPrice, shippingPrice, taxPrice, status, createdAt } = orderDetail;
    
    return (
      <div className="bg-gray-50 min-h-[80vh] py-10 pb-20">
        <div className="container-custom max-w-4xl">
          <div className="flex items-center gap-4 mb-8">
            <Link to="/orders" className="text-gray-500 hover:text-primary font-medium">My Orders</Link>
            <ChevronRight size={16} className="text-gray-400" />
            <span className="font-bold text-gray-900">Order #{orderDetail._id.substring(0, 8)}</span>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm mb-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-6 border-b border-gray-100 mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold mb-1">Order Details</h1>
                <p className="text-sm text-gray-500">Placed on {formatDate(createdAt)}</p>
              </div>
              <div className="flex gap-3">
                <span className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 ${isPaid ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {isPaid ? <CheckCircle size={16} /> : <Clock size={16} />}
                  {isPaid ? 'Paid' : 'Unpaid'}
                </span>
                <span className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 ${status === 'Delivered' ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'}`}>
                  {status === 'Delivered' ? <CheckCircle size={16} /> : <Truck size={16} />}
                  {status}
                </span>
              </div>
            </div>

            <div className="space-y-6">
              {orderItems.map(item => (
                <div key={item._id} className="flex items-center gap-4">
                  <img src={item.product?.images?.[0]?.url || 'https://via.placeholder.com/100'} alt={item.name} className="w-20 h-20 bg-gray-50 rounded-xl p-2 mix-blend-multiply border border-gray-100" />
                  <div className="flex-1">
                    <Link to={`/product/${item.product?._id}`} className="font-bold text-gray-900 hover:text-brand-purple line-clamp-1">{item.name}</Link>
                    <p className="text-sm text-gray-500 mt-1">Qty: {item.quantity} | {item.size} {item.colour && `| ${item.colour}`}</p>
                  </div>
                  <div className="font-bold text-lg">₹{item.price}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Shipping & Payment Info */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h3 className="text-lg font-bold mb-4 pb-4 border-b border-gray-100">Shipping & Payment</h3>
              <div className="space-y-4 text-sm text-gray-700">
                <div>
                  <span className="font-semibold block mb-1">Shipping Address:</span>
                  <p>{shippingAddress.fullName}</p>
                  <p>{shippingAddress.addressLine1}, {shippingAddress.addressLine2}</p>
                  <p>{shippingAddress.city}, {shippingAddress.state} {shippingAddress.pincode}</p>
                  <p>{shippingAddress.country}</p>
                  <p>Phone: {shippingAddress.phone}</p>
                </div>
                <div>
                  <span className="font-semibold block mb-1">Payment Method:</span>
                  <p>{paymentMethod}</p>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-3xl p-8 shadow-sm">
              <h3 className="text-lg font-bold mb-4 pb-4 border-b border-gray-100">Order Summary</h3>
              <div className="space-y-3 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-100">
                <div className="flex justify-between"><span>Items Total</span><span className="font-medium text-gray-900">₹{orderItems.reduce((acc, item) => acc + item.price * item.quantity, 0)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className="font-medium text-gray-900">₹{shippingPrice}</span></div>
                <div className="flex justify-between"><span>Tax</span><span className="font-medium text-gray-900">₹{taxPrice}</span></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-gray-900">Total</span>
                <span className="text-2xl font-black text-primary">₹{totalPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── ORDERS LIST VIEW ──
  return (
    <div className="bg-gray-50 min-h-[80vh] py-10 pb-20">
      <div className="container-custom max-w-5xl">
        <h1 className="text-3xl font-black text-primary mb-8">My Orders</h1>
        
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
              <Package size={32} />
            </div>
            <h3 className="text-2xl font-bold mb-2">No orders found</h3>
            <p className="text-gray-500 mb-6">Looks like you haven't made any purchases yet.</p>
            <Link to="/shop" className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map(order => (
              <div key={order._id} className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-bold text-lg text-gray-900">Order #{order._id.substring(0, 8)}</span>
                      <span className={`px-2 py-1 rounded-lg text-xs font-bold ${order.status === 'Delivered' ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">Placed on {formatDate(order.createdAt)}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-sm text-gray-500 mb-1">Total Amount</p>
                    <p className="font-black text-xl text-primary">₹{order.totalPrice}</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex gap-4 overflow-x-auto w-full md:w-auto pb-2">
                    {order.orderItems.slice(0, 3).map((item, idx) => (
                      <img key={idx} src={item.product?.images?.[0]?.url || 'https://via.placeholder.com/100'} alt="product" className="w-20 h-20 bg-gray-50 rounded-xl p-2 border border-gray-100 mix-blend-multiply shrink-0" />
                    ))}
                    {order.orderItems.length > 3 && (
                      <div className="w-20 h-20 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center font-bold text-gray-500 shrink-0">
                        +{order.orderItems.length - 3}
                      </div>
                    )}
                  </div>
                  <Link to={`/orders/${order._id}`} className="w-full md:w-auto btn-secondary">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
