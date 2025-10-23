import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { products } from '../data/products';

const SearchModal = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }

    const results = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    ).slice(0, 5); // Limit to 5 results

    setSearchResults(results);
  }, [searchQuery]);

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
    onClose();
    setSearchQuery('');
  };

  const handleViewAll = () => {
    navigate(`/shop`);
    onClose();
    setSearchQuery('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl animate-slideDown">
        <div className="p-6">
          {/* Search Input */}
          <div className="relative mb-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products..."
              autoFocus
              className="w-full px-4 py-4 pl-12 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-accent transition-colors text-lg"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
            <button
              onClick={onClose}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Search Results */}
          {searchQuery && (
            <div className="max-h-96 overflow-y-auto">
              {searchResults.length > 0 ? (
                <>
                  <div className="space-y-2">
                    {searchResults.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleProductClick(product.id)}
                        className="w-full flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-xl transition-colors text-left"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{product.name}</h4>
                          <p className="text-sm text-gray-500">{product.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-accent">${product.price}</p>
                          <div className="flex items-center text-sm text-gray-500">
                            <span>⭐ {product.rating}</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleViewAll}
                    className="w-full mt-4 py-3 text-accent hover:text-accent-dark font-semibold border-t pt-4"
                  >
                    View all results in Shop →
                  </button>
                </>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">No products found</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Try searching with different keywords
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Quick Links */}
          {!searchQuery && (
            <div className="py-8">
              <p className="text-sm text-gray-500 mb-4">Popular Categories</p>
              <div className="grid grid-cols-2 gap-3">
                {['Smartphones', 'Laptops', 'Headphones', 'Tablets'].map((category) => (
                  <button
                    key={category}
                    onClick={() => setSearchQuery(category)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors text-left"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
