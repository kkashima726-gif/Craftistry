import React, { useState } from 'react';
import { Package, Search, Filter, Eye, Truck, CheckCircle, Clock, AlertCircle, MapPin, Calendar, CreditCard, User } from 'lucide-react';

interface Order {
  id: string;
  orderNumber: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  total: number;
  items: {
    id: string;
    name: string;
    image: string;
    quantity: number;
    price: number;
    artisan: string;
  }[];
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  trackingNumber?: string;
  estimatedDelivery?: string;
  paymentMethod: string;
}

const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'CRF-2024-001',
    status: 'delivered',
    date: '2024-01-15',
    total: 2500,
    items: [
      {
        id: '1',
        name: 'Madhubani Festival Scene',
        image: '/products/madhubani/festival-scene-1.jpg',
        quantity: 1,
        price: 2500,
        artisan: 'Priya Sharma'
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      address: '123 Main Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      phone: '+91 98765 43210'
    },
    trackingNumber: 'TRK123456789',
    estimatedDelivery: '2024-01-20',
    paymentMethod: 'Credit Card'
  },
  {
    id: '2',
    orderNumber: 'CRF-2024-002',
    status: 'shipped',
    date: '2024-01-20',
    total: 1800,
    items: [
      {
        id: '2',
        name: 'Gond Tribal Art',
        image: '/products/gond/tribal-dance-1.jpg',
        quantity: 2,
        price: 900,
        artisan: 'Rajesh Gond'
      }
    ],
    shippingAddress: {
      name: 'Jane Smith',
      address: '456 Park Avenue',
      city: 'Delhi',
      state: 'Delhi',
      zipCode: '110001',
      phone: '+91 98765 43211'
    },
    trackingNumber: 'TRK987654321',
    estimatedDelivery: '2024-01-25',
    paymentMethod: 'UPI'
  },
  {
    id: '3',
    orderNumber: 'CRF-2024-003',
    status: 'confirmed',
    date: '2024-01-22',
    total: 3200,
    items: [
      {
        id: '3',
        name: 'Warli Painting Set',
        image: '/products/warli/tribal-dance-1.jpg',
        quantity: 1,
        price: 3200,
        artisan: 'Sunita Patil'
      }
    ],
    shippingAddress: {
      name: 'Mike Johnson',
      address: '789 Oak Street',
      city: 'Bangalore',
      state: 'Karnataka',
      zipCode: '560001',
      phone: '+91 98765 43212'
    },
    paymentMethod: 'Net Banking'
  }
];

const statusConfig = {
  pending: { color: 'text-yellow-600 bg-yellow-100', icon: Clock, label: 'Pending' },
  confirmed: { color: 'text-blue-600 bg-blue-100', icon: CheckCircle, label: 'Confirmed' },
  shipped: { color: 'text-purple-600 bg-purple-100', icon: Truck, label: 'Shipped' },
  delivered: { color: 'text-green-600 bg-green-100', icon: CheckCircle, label: 'Delivered' },
  cancelled: { color: 'text-red-600 bg-red-100', icon: AlertCircle, label: 'Cancelled' }
};

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: keyof typeof statusConfig) => {
    const Icon = statusConfig[status].icon;
    return <Icon className="w-4 h-4" />;
  };

  const handleTrackOrder = (order: Order) => {
    setSelectedOrder(order);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Orders</h1>
          <p className="text-gray-600">Track and manage your orders</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by order number or product name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const statusInfo = statusConfig[order.status];
              const StatusIcon = statusInfo.icon;
              
              return (
                <div key={order.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">Order #{order.orderNumber}</h3>
                          <p className="text-sm text-gray-500">Placed on {new Date(order.date).toLocaleDateString()}</p>
                        </div>
                        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${statusInfo.color}`}>
                          <StatusIcon className="w-4 h-4" />
                          <span className="text-sm font-medium">{statusInfo.label}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Items ({order.items.length})</h4>
                          <div className="space-y-2">
                            {order.items.map((item) => (
                              <div key={item.id} className="flex items-center space-x-3">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-12 h-12 rounded-lg object-cover"
                                />
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                                  <p className="text-xs text-gray-500">by {item.artisan} • Qty: {item.quantity}</p>
                                </div>
                                <p className="text-sm font-medium text-gray-900">₹{item.price.toLocaleString()}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-medium text-gray-900 mb-2">Shipping Address</h4>
                          <div className="text-sm text-gray-600">
                            <p className="font-medium">{order.shippingAddress.name}</p>
                            <p>{order.shippingAddress.address}</p>
                            <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                            <p>{order.shippingAddress.phone}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2 sm:mb-0">
                          <div className="flex items-center space-x-1">
                            <CreditCard className="w-4 h-4" />
                            <span>{order.paymentMethod}</span>
                          </div>
                          {order.trackingNumber && (
                            <div className="flex items-center space-x-1">
                              <Truck className="w-4 h-4" />
                              <span>Tracking: {order.trackingNumber}</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-gray-900">₹{order.total.toLocaleString()}</span>
                          <button
                            onClick={() => handleTrackOrder(order)}
                            className="flex items-center space-x-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                            <span>Track Order</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Order Status */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">Order #{selectedOrder.orderNumber}</h3>
                    <p className="text-sm text-gray-500">Placed on {new Date(selectedOrder.date).toLocaleDateString()}</p>
                  </div>
                  <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${statusConfig[selectedOrder.status].color}`}>
                    {getStatusIcon(selectedOrder.status)}
                    <span className="text-sm font-medium">{statusConfig[selectedOrder.status].label}</span>
                  </div>
                </div>

                {/* Tracking Info */}
                {selectedOrder.trackingNumber && (
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">Tracking Information</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Tracking Number</p>
                        <p className="font-medium">{selectedOrder.trackingNumber}</p>
                      </div>
                      {selectedOrder.estimatedDelivery && (
                        <div>
                          <p className="text-sm text-gray-600">Estimated Delivery</p>
                          <p className="font-medium">{new Date(selectedOrder.estimatedDelivery).toLocaleDateString()}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Items */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Items</h4>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div key={item.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-500">by {item.artisan}</p>
                          <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-medium text-gray-900">₹{item.price.toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">Total</span>
                    <span className="text-lg font-bold text-gray-900">₹{selectedOrder.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
