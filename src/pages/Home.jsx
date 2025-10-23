import { Link } from 'react-router-dom';
import { ChevronRight, Star, TrendingUp, Shield, Truck, Headphones } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories, testimonials } from '../data/products';
import { useState } from 'react';

const Home = () => {
  const [email, setEmail] = useState('');
  const featuredProducts = products.filter(p => p.featured);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary via-primary-dark to-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Next-Gen <span className="text-accent">Electronics</span> For Tech Enthusiasts
              </h1>
              <p className="text-xl mb-8 text-gray-200">
                Discover the latest smartphones, laptops, and accessories with unbeatable prices and quality.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/shop"
                  className="bg-accent text-primary px-8 py-4 rounded-lg font-semibold hover:bg-accent-dark transition-colors flex items-center space-x-2"
                >
                  <span>Shop Now</span>
                  <ChevronRight size={20} />
                </Link>
                <Link
                  to="/about"
                  className="border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600"
                alt="Electronics"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent text-primary w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Truck size={28} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
              <p className="text-gray-600">On orders over $100</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent text-primary w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Shield size={28} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
              <p className="text-gray-600">100% secure transactions</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent text-primary w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <TrendingUp size={28} />
              </div>
              <h3 className="font-semibold text-lg mb-2">Best Prices</h3>
              <p className="text-gray-600">Guaranteed low prices</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent text-primary w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Headphones size={28} />
              </div>
              <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
              <p className="text-gray-600">Dedicated customer service</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Shop by Category</h2>
            <p className="text-gray-600 text-lg">Browse our extensive collection of electronics</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/shop?category=${category.name}`}
                className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-all-smooth transform hover:-translate-y-1"
              >
                <div className="text-5xl mb-3">{category.icon}</div>
                <h3 className="font-semibold text-lg text-gray-800">{category.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{category.count} Products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Products</h2>
            <p className="text-gray-600 text-lg">Check out our most popular items</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center space-x-2 bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
            >
              <span>View All Products</span>
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-gray-200 text-lg">Real reviews from real customers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white text-gray-800 rounded-lg p-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Stay Updated</h2>
          <p className="text-gray-600 text-lg mb-8">
            Subscribe to our newsletter for the latest products and exclusive deals
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-4 rounded-lg border-2 border-gray-300 focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="bg-accent text-primary px-8 py-4 rounded-lg font-semibold hover:bg-accent-dark transition-colors whitespace-nowrap"
            >
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
