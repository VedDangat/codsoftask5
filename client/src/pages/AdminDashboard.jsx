import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingBag, Users, TrendingUp, Edit, Trash2, Plus } from 'lucide-react';
import api from '../utils/api';
import Loader from '../components/common/Loader';
import { formatDate } from '../utils/helpers';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(true);
  
  // Data States
  const [stats, setStats] = useState({ totalOrders: 0, totalRevenue: 0, totalProducts: 0, totalUsers: 0 });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, [activeTab]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'dashboard') {
        const [ordersRes, productsRes, usersRes] = await Promise.all([
          api.get('/orders'), api.get('/products?limit=1000'), api.get('/auth/users')
        ]);
        const allOrders = ordersRes.data.orders;
        const revenue = allOrders.reduce((sum, ord) => sum + (ord.isPaid ? ord.totalPrice : 0), 0);
        
        setStats({
          totalOrders: allOrders.length,
          totalRevenue: revenue,
          totalProducts: productsRes.data.total,
          totalUsers: usersRes.data.users?.length || 0
        });
      } else if (activeTab === 'products') {
        const { data } = await api.get('/products?limit=1000');
        setProducts(data.products);
      } else if (activeTab === 'orders') {
        const { data } = await api.get('/orders');
        setOrders(data.orders);
      } else if (activeTab === 'users') {
        const { data } = await api.get('/auth/users');
        setUsers(data.users);
      }
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        toast.success('Product deleted');
        fetchDashboardData();
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      toast.success('Order status updated');
      fetchDashboardData();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'users', label: 'Users', icon: Users },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container-custom max-w-7xl">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Admin Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-3xl p-6 shadow-sm sticky top-28">
              <h2 className="text-xl font-black text-primary mb-6">Admin Panel</h2>
              <nav className="space-y-2">
                {menuItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-primary text-white font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    <item.icon size={18} /> {item.label}
                  </button>
                ))}
              </nav>
              <div className="mt-8 pt-6 border-t border-gray-100">
                <Link to="/" className="text-sm text-brand-purple font-medium hover:underline">← Back to Store</Link>
              </div>
            </div>
          </div>

          {/* Admin Content */}
          <div className="flex-1">
            {loading ? <Loader /> : (
              <div className="bg-white rounded-3xl p-8 shadow-sm min-h-[600px]">
                
                {/* ── DASHBOARD TAB ── */}
                {activeTab === 'dashboard' && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-bold mb-6">Overview</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="bg-lavender-light p-6 rounded-2xl">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-purple mb-4 shadow-sm"><TrendingUp size={20} /></div>
                        <p className="text-gray-500 text-sm font-medium mb-1">Total Revenue</p>
                        <h3 className="text-2xl font-black text-primary">₹{stats.totalRevenue.toLocaleString()}</h3>
                      </div>
                      <div className="bg-blue-50 p-6 rounded-2xl">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-500 mb-4 shadow-sm"><ShoppingBag size={20} /></div>
                        <p className="text-gray-500 text-sm font-medium mb-1">Total Orders</p>
                        <h3 className="text-2xl font-black text-primary">{stats.totalOrders}</h3>
                      </div>
                      <div className="bg-green-50 p-6 rounded-2xl">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-green-500 mb-4 shadow-sm"><Package size={20} /></div>
                        <p className="text-gray-500 text-sm font-medium mb-1">Products</p>
                        <h3 className="text-2xl font-black text-primary">{stats.totalProducts}</h3>
                      </div>
                      <div className="bg-orange-50 p-6 rounded-2xl">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-orange-500 mb-4 shadow-sm"><Users size={20} /></div>
                        <p className="text-gray-500 text-sm font-medium mb-1">Users</p>
                        <h3 className="text-2xl font-black text-primary">{stats.totalUsers}</h3>
                      </div>
                    </div>
                  </div>
                )}

                {/* ── PRODUCTS TAB ── */}
                {activeTab === 'products' && (
                  <div className="animate-fade-in">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold">Products Management</h2>
                      <button className="btn-primary flex items-center gap-2 py-2 px-4 text-sm">
                        <Plus size={16} /> Add Product
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                            <th className="p-4 font-semibold rounded-tl-xl">Product</th>
                            <th className="p-4 font-semibold">Price</th>
                            <th className="p-4 font-semibold">Stock</th>
                            <th className="p-4 font-semibold rounded-tr-xl">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {products.map(product => (
                            <tr key={product._id} className="hover:bg-gray-50/50 transition-colors">
                              <td className="p-4 flex items-center gap-3">
                                <img src={product.images[0]?.url} className="w-10 h-10 rounded-lg object-cover bg-gray-100" alt="" />
                                <div>
                                  <p className="font-bold text-gray-900 line-clamp-1">{product.name}</p>
                                  <p className="text-xs text-gray-500">{product.category}</p>
                                </div>
                              </td>
                              <td className="p-4 font-medium">₹{product.price}</td>
                              <td className="p-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                  {product.stock}
                                </span>
                              </td>
                              <td className="p-4 flex items-center gap-2">
                                <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Edit size={16} /></button>
                                <button onClick={() => deleteProduct(product._id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* ── ORDERS TAB ── */}
                {activeTab === 'orders' && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-bold mb-6">Orders Management</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                            <th className="p-4 font-semibold rounded-tl-xl">ID / Date</th>
                            <th className="p-4 font-semibold">User</th>
                            <th className="p-4 font-semibold">Total</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold rounded-tr-xl">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {orders.map(order => (
                            <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                              <td className="p-4">
                                <p className="font-bold text-gray-900">#{order._id.substring(0, 8)}</p>
                                <p className="text-xs text-gray-500">{formatDate(order.createdAt)}</p>
                              </td>
                              <td className="p-4 text-sm font-medium">{order.user?.name || 'Guest'}</td>
                              <td className="p-4 font-bold">₹{order.totalPrice}</td>
                              <td className="p-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : order.status === 'Processing' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                                  {order.status}
                                </span>
                              </td>
                              <td className="p-4">
                                <select 
                                  value={order.status} 
                                  onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                  className="text-sm bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 outline-none focus:border-primary"
                                >
                                  <option value="Processing">Processing</option>
                                  <option value="Shipped">Shipped</option>
                                  <option value="Delivered">Delivered</option>
                                  <option value="Cancelled">Cancelled</option>
                                </select>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* ── USERS TAB ── */}
                {activeTab === 'users' && (
                  <div className="animate-fade-in">
                    <h2 className="text-2xl font-bold mb-6">Users Management</h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-gray-50 text-gray-500 text-sm uppercase tracking-wider">
                            <th className="p-4 font-semibold rounded-tl-xl">Name</th>
                            <th className="p-4 font-semibold">Email</th>
                            <th className="p-4 font-semibold">Role</th>
                            <th className="p-4 font-semibold rounded-tr-xl">Joined</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {users.map(u => (
                            <tr key={u._id} className="hover:bg-gray-50/50 transition-colors">
                              <td className="p-4 font-bold text-gray-900">{u.name}</td>
                              <td className="p-4 text-sm text-gray-600">{u.email}</td>
                              <td className="p-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${u.role === 'admin' ? 'bg-brand-purple text-white' : 'bg-gray-100 text-gray-700'}`}>
                                  {u.role.toUpperCase()}
                                </span>
                              </td>
                              <td className="p-4 text-sm text-gray-500">{formatDate(u.createdAt)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
