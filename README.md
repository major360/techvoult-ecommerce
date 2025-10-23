# TechVault - Electronics E-Commerce Store

A modern, responsive e-commerce website for an electronics store built with React and Tailwind CSS.

## Features

- 🏠 **Home Page**: Hero banner, product categories, popular products carousel, testimonials, and newsletter signup
- 🛒 **Shop Page**: Responsive product grid with filters (category, price, rating) and sorting options
- 📱 **Product Details**: Image gallery, specifications, add-to-cart functionality, and related products
- 🛍️ **Shopping Cart**: Cart management with quantity controls and totals
- 💳 **Checkout**: Complete checkout flow with order summary
- 👤 **Authentication**: Login and registration pages
- 📄 **About & Contact**: Informational pages with forms

## Tech Stack

- **React** - UI library
- **React Router** - Client-side routing
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Vite** - Build tool

## Design Features

- Modern tech-inspired theme (dark blue, white, and electric yellow)
- Poppins font throughout
- Fully responsive design
- Smooth animations and transitions
- Portfolio-quality UI/UX

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
e-commerce/
├── src/
│   ├── components/         # Reusable components
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ProductCard.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Login.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   ├── context/            # React Context
│   │   └── CartContext.jsx
│   ├── data/               # Mock data
│   │   └── products.js
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── postcss.config.js       # PostCSS configuration
```

## Features in Detail

### Shopping Cart
- Persistent cart using localStorage
- Add/remove items
- Update quantities
- Real-time total calculations

### Product Filtering
- Filter by category
- Price range slider
- Minimum rating filter
- Multiple sort options

### Responsive Design
- Mobile-first approach
- Breakpoints for all screen sizes
- Touch-friendly UI elements

## License

MIT

## Author

TechVault Team
