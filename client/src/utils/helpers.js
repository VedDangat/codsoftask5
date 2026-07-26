export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export const formatDate = (date) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date));

export const getDiscountedPrice = (price, discount) =>
  Math.round(price - (price * discount) / 100);

export const getRatingLabel = (rating) => {
  if (rating >= 4.5) return 'Excellent';
  if (rating >= 4) return 'Very Good';
  if (rating >= 3) return 'Good';
  if (rating >= 2) return 'Average';
  return 'Poor';
};

export const getStatusColor = (status) => {
  const map = {
    Pending: 'status-pending',
    Confirmed: 'status-confirmed',
    Processing: 'status-processing',
    Shipped: 'status-shipped',
    Delivered: 'status-delivered',
    Cancelled: 'status-cancelled',
    Refunded: 'status-cancelled',
  };
  return map[status] || 'status-pending';
};

export const truncate = (text, length = 80) =>
  text.length > length ? text.substring(0, length) + '...' : text;

export const getInitials = (name) =>
  name?.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2) || 'U';
