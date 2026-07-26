import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { User, Settings, Package, Heart, LogOut } from 'lucide-react';
import { updateProfile, logout } from '../store/authSlice';

const Profile = () => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector(state => state.auth);

  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    currentPassword: '',
    newPassword: '',
  });

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    dispatch(updateProfile(formData));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="bg-gray-50 min-h-[80vh] py-10 pb-20">
      <div className="container-custom max-w-6xl">
        <h1 className="text-3xl font-black text-primary mb-8">My Account</h1>
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <div className="bg-white rounded-3xl p-6 shadow-sm sticky top-28">
              <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-100">
                <div className="w-14 h-14 rounded-full bg-gradient-purple flex items-center justify-center text-white font-bold text-xl shadow-md">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 line-clamp-1">{user?.name}</h3>
                  <p className="text-xs text-gray-500">{user?.role === 'admin' ? 'Administrator' : 'Member'}</p>
                </div>
              </div>

              <nav className="space-y-2">
                <button 
                  onClick={() => setActiveTab('profile')} 
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'profile' ? 'bg-primary text-white font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <User size={18} /> Personal Info
                </button>
                <button 
                  onClick={() => setActiveTab('settings')} 
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-primary text-white font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <Settings size={18} /> Settings
                </button>
                <button 
                  onClick={handleLogout} 
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all text-left"
                >
                  <LogOut size={18} /> Logout
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-3xl p-8 shadow-sm min-h-[500px]">
              
              {activeTab === 'profile' && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
                  <form onSubmit={handleUpdateProfile} className="space-y-6 max-w-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input name="name" value={formData.name} onChange={handleChange} required type="text" className="input-field" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <input name="phone" value={formData.phone} onChange={handleChange} type="text" className="input-field" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                      <input name="email" value={formData.email} onChange={handleChange} required type="email" className="input-field bg-gray-50 text-gray-500" disabled />
                      <p className="text-xs text-gray-500 mt-1">Email address cannot be changed.</p>
                    </div>
                    
                    <div className="pt-6 border-t border-gray-100">
                      <h3 className="text-lg font-bold mb-4">Change Password</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                          <input name="currentPassword" value={formData.currentPassword} onChange={handleChange} type="password" placeholder="Leave blank to keep same" className="input-field" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                          <input name="newPassword" value={formData.newPassword} onChange={handleChange} type="password" placeholder="Leave blank to keep same" className="input-field" />
                        </div>
                      </div>
                    </div>

                    <button type="submit" disabled={loading} className={`btn-primary px-8 ${loading ? 'opacity-70' : ''}`}>
                      {loading ? 'Saving...' : 'Save Changes'}
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="animate-fade-in">
                  <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
                  <div className="space-y-6 max-w-2xl">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-2xl">
                      <div>
                        <h4 className="font-bold text-gray-900">Email Notifications</h4>
                        <p className="text-sm text-gray-500">Receive order updates and offers</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-red-100 bg-red-50 rounded-2xl">
                      <div>
                        <h4 className="font-bold text-red-700">Delete Account</h4>
                        <p className="text-sm text-red-500">Permanently delete your account and data</p>
                      </div>
                      <button className="px-4 py-2 bg-white text-red-600 font-medium rounded-xl border border-red-200 hover:bg-red-600 hover:text-white transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
