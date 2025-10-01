import React, { useState, useEffect } from 'react';
import { HeroSection } from '../components/HeroSection';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { Newsletter } from '../components/Newsletter';
import { Footer } from '../components/Footer';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    originalPrice: 149.99,
    category: 'electronics',
    description: 'High-quality wireless headphones with noise cancellation',
    stock: 15,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg',
    rating: 4.8,
    reviewCount: 324,
    isNew: false,
    isOnSale: true,
    tags: ['wireless', 'noise-cancelling', 'premium']
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 249.99,
    category: 'electronics',
    description: 'Advanced fitness tracking and smart notifications',
    stock: 8,
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg',
    rating: 4.6,
    reviewCount: 189,
    isNew: true,
    isOnSale: false,
    tags: ['fitness', 'smart', 'health']
  },
  {
    id: 3,
    name: 'Coffee Maker',
    price: 149.99,
    category: 'appliances',
    description: 'Programmable coffee maker with thermal carafe',
    stock: 12,
    image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg',
    rating: 4.4,
    reviewCount: 97,
    isNew: false,
    isOnSale: false,
    tags: ['coffee', 'kitchen', 'programmable']
  },
  {
    id: 4,
    name: 'Running Shoes',
    price: 89.99,
    originalPrice: 120.00,
    category: 'clothing',
    description: 'Comfortable running shoes for daily training',
    stock: 25,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg',
    rating: 4.7,
    reviewCount: 156,
    isNew: false,
    isOnSale: true,
    tags: ['running', 'comfortable', 'athletic']
  },
  {
    id: 5,
    name: 'Desk Lamp',
    price: 45.99,
    category: 'home',
    description: 'LED desk lamp with adjustable brightness',
    stock: 20,
    image: 'https://images.pexels.com/photos/1166644/pexels-photo-1166644.jpeg',
    rating: 4.3,
    reviewCount: 73,
    isNew: true,
    isOnSale: false,
    tags: ['LED', 'adjustable', 'modern']
  },
  {
    id: 6,
    name: 'Bluetooth Speaker',
    price: 79.99,
    category: 'electronics',
    description: 'Portable bluetooth speaker with excellent sound quality',
    stock: 18,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg',
    rating: 4.5,
    reviewCount: 201,
    isNew: false,
    isOnSale: false,
    tags: ['bluetooth', 'portable', 'wireless']
  }
];

interface HomePageProps {
  searchQuery?: string;
}

export const HomePage: React.FC<HomePageProps> = ({ searchQuery = '' }) => {
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(mockProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');

  useEffect(() => {
    let filtered = products;
    
    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        // Keep original order for 'featured'
        break;
    }
    
    setFilteredProducts(filtered);
  }, [searchQuery, products, selectedCategory, sortBy]);

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Featured Products Carousel */}
      <FeaturedProducts products={products} />
      
      {/* All Products Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                All Products
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Browse our complete collection
              </p>
            </div>
            
            {/* Filters and Sort */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6 lg:mt-0">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {(searchQuery || selectedCategory !== 'all') && (
            <div className="mb-8">
              <p className="text-gray-600 dark:text-gray-400" data-testid="search-results-info">
                Showing {filteredProducts.length} results
                {searchQuery && ` for "${searchQuery}"`}
                {selectedCategory !== 'all' && ` in ${selectedCategory}`}
              </p>
            </div>
          )}

          <div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            data-testid="products-grid"
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20" data-testid="no-products">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No products found</h3>
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </section>
      
      {/* Newsletter Popup */}
      <Newsletter />
      
      {/* Footer */}
      <Footer />
    </div>
  );
};