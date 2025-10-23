import { Target, Users, Award, TrendingUp } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Happy Customers', value: '50,000+', icon: Users },
    { label: 'Products Sold', value: '100,000+', icon: TrendingUp },
    { label: 'Years in Business', value: '10+', icon: Award },
    { label: 'Countries Served', value: '25+', icon: Target },
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://ui-avatars.com/api/?name=Sarah+Johnson&size=200&background=1e3a8a&color=fff',
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://ui-avatars.com/api/?name=Michael+Chen&size=200&background=1e3a8a&color=fff',
    },
    {
      name: 'Emily Davis',
      role: 'Head of Operations',
      image: 'https://ui-avatars.com/api/?name=Emily+Davis&size=200&background=1e3a8a&color=fff',
    },
    {
      name: 'David Wilson',
      role: 'Customer Success',
      image: 'https://ui-avatars.com/api/?name=David+Wilson&size=200&background=1e3a8a&color=fff',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary via-primary-dark to-primary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About TechVault</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Your trusted partner in bringing the latest technology to your doorstep since 2015
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="text-primary" size={28} />
                </div>
                <p className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                Founded in 2015, TechVault started with a simple mission: to make the latest technology
                accessible to everyone. What began as a small online store has grown into a trusted
                destination for tech enthusiasts worldwide.
              </p>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                We pride ourselves on offering authentic products, competitive prices, and exceptional
                customer service. Our team of tech experts carefully curates every product to ensure
                you get the best value for your money.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, we serve customers in over 25 countries and continue to expand our product
                range to meet your evolving needs.
              </p>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600"
                alt="Our Team"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">
            Our Mission & Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🎯
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Quality First</h3>
              <p className="text-gray-600">
                We source only authentic products from authorized distributors to ensure you receive
                genuine, high-quality electronics.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                💡
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Innovation</h3>
              <p className="text-gray-600">
                We stay ahead of the curve, bringing you the latest technology and innovations as
                soon as they hit the market.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                🤝
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Customer Focus</h3>
              <p className="text-gray-600">
                Your satisfaction is our priority. We offer 24/7 support, easy returns, and a
                hassle-free shopping experience.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-16 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Meet Our Team</h2>
          <p className="text-gray-200 text-center mb-12 text-lg">
            The passionate people behind TechVault
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-accent"
                />
                <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                <p className="text-gray-300 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Ready to Experience the Best in Tech?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Join thousands of satisfied customers and discover why TechVault is the preferred
            choice for electronics shopping.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/shop"
              className="bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-dark transition-colors"
            >
              Start Shopping
            </a>
            <a
              href="/contact"
              className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
