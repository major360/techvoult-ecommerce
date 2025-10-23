import { useState } from 'react';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Wishlist = () => {
  const { user } = useAuth();
  const { addToCart } = useCart();
  
  // Mock wishlist - in a real app, this would be stored in a database
  // For now, we'll show a few sample products
  const [wishlist, setWishlist] = useState(
    products.slice(0, 4).map(product => ({ ...product, addedDate: '2024-01-15' }))
  );

  const removeFromWishlist = (productId) => {
    setWishlist(wishlist.filter(item => item.id !== productId));
  };

  const moveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  const clearWishlist = () => {
    if (window.confirm('Are you sure you want to clear your entire wishlist?')) {
      setWishlist([]);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-serif font-bold text-primary mb-2">
                My Wishlist
              </h1>
              <p className="text-gray-600">
                {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved for later
              </p>
            </div>
            {wishlist.length > 0 && (
              <button
                onClick={clearWishlist}
                className="px-6 py-2 border-2 border-red-500 text-red-500 rounded-full font-semibold hover:bg-red-500 hover:text-white transition-all duration-300"
              >
                Clear Wishlist
              </button>
            )}
          </div>

          {wishlist.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <Heart className="mx-auto text-gray-300 mb-4" size={64} />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Your wishlist is empty
              </h3>
              <p className="text-gray-600 mb-6">
                Save items you love to your wishlist and shop them later
              </p>
              <a
                href="/shop"
                className="inline-block px-8 py-3 bg-accent text-white rounded-full font-semibold hover:bg-accent-dark transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Start Shopping
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlist.map((product) => (
                <div key={product.id} className="relative">
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                    <div className="relative overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3">
                        <button
                          onClick={() => removeFromWishlist(product.id)}
                          className="p-2 bg-white rounded-full shadow-lg hover:bg-red-50 hover:text-red-500 transition-all duration-300"
                          title="Remove from wishlist"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      {product.discount && (
                        <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          -{product.discount}%
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <div className="mb-3">
                        <span className="text-xs text-gray-500 uppercase tracking-wider">
                          {product.category}
                        </span>
                        <h3 className="text-lg font-bold text-primary mt-1 mb-2">
                          {product.name}
                        </h3>
                        <div className="flex items-center space-x-2">
                          {product.discount ? (
                            <>
                              <span className="text-xl font-bold text-accent">
                                ${product.salePrice.toFixed(2)}
                              </span>
                              <span className="text-sm text-gray-400 line-through">
                                ${product.price.toFixed(2)}
                              </span>
                            </>
                          ) : (
                            <span className="text-xl font-bold text-accent">
                              ${product.price.toFixed(2)}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => moveToCart(product)}
                          className="flex-1 bg-accent text-white py-2 rounded-full font-semibold hover:bg-accent-dark transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                          <ShoppingCart size={18} />
                          <span>Add to Cart</span>
                        </button>
                      </div>

                      <p className="text-xs text-gray-400 mt-3 text-center">
                        Added {new Date(product.addedDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {wishlist.length > 0 && (
            <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-serif font-bold text-primary mb-4">
                You Might Also Like
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.slice(4, 8).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
