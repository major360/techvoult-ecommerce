import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all-smooth transform hover:-translate-y-1"
    >
      <div className="relative overflow-hidden group">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {product.featured && (
          <span className="absolute top-2 left-2 bg-accent text-primary px-3 py-1 rounded-full text-xs font-semibold">
            Featured
          </span>
        )}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 bg-primary text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary-dark"
        >
          <ShoppingCart size={20} />
        </button>
      </div>
      <div className="p-4">
        <span className="text-xs text-gray-500 uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="font-semibold text-lg mt-1 mb-2 text-gray-800 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-2 mb-3">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">
            ${product.price.toLocaleString()}
          </span>
          <div className="flex items-center space-x-1">
            <Star size={16} className="fill-accent text-accent" />
            <span className="text-sm font-medium text-gray-700">
              {product.rating}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
