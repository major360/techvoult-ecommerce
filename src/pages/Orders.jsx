import { useAuth } from '../context/AuthContext';
import { Package, Calendar, CreditCard, MapPin } from 'lucide-react';

const Orders = () => {
  const { user } = useAuth();

  // Mock orders data - in a real app, this would come from an API
  const orders = [
    {
      id: 'ORD-12345',
      date: '2024-01-15',
      status: 'Delivered',
      total: 1299.99,
      items: [
        { name: 'iPhone 15 Pro Max', quantity: 1, price: 1299.99 }
      ],
      address: '123 Main St, New York, NY 10001'
    },
    {
      id: 'ORD-12344',
      date: '2024-01-10',
      status: 'Processing',
      total: 449.98,
      items: [
        { name: 'Sony WH-1000XM5', quantity: 1, price: 349.99 },
        { name: 'Anker PowerCore', quantity: 1, price: 99.99 }
      ],
      address: '123 Main St, New York, NY 10001'
    },
    {
      id: 'ORD-12343',
      date: '2024-01-05',
      status: 'Delivered',
      total: 1799.97,
      items: [
        { name: 'MacBook Pro 14"', quantity: 1, price: 1799.97 }
      ],
      address: '123 Main St, New York, NY 10001'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Shipped':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-serif font-bold text-primary mb-2">
              My Orders
            </h1>
            <p className="text-gray-600">
              Welcome back, {user?.name}! Track and manage your orders.
            </p>
          </div>

          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <Package className="mx-auto text-gray-300 mb-4" size={64} />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No orders yet
              </h3>
              <p className="text-gray-600 mb-6">
                Start shopping to see your orders here
              </p>
              <a
                href="/shop"
                className="inline-block px-8 py-3 bg-accent text-white rounded-full font-semibold hover:bg-accent-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Browse Products
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex flex-wrap items-center justify-between mb-6 pb-4 border-b">
                    <div className="flex items-center space-x-4">
                      <div>
                        <p className="text-sm text-gray-500">Order ID</p>
                        <p className="font-semibold text-primary">{order.id}</p>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Calendar size={16} />
                        <span className="text-sm">{new Date(order.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-gray-800">{item.name}</p>
                          <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-primary">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between pt-4 border-t">
                    <div className="flex items-start space-x-2 text-gray-600 mb-3 md:mb-0">
                      <MapPin size={18} className="flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{order.address}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CreditCard className="text-gray-400" size={20} />
                      <span className="text-xl font-bold text-primary">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
