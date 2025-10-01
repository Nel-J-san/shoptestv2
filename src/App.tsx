import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { CartPage } from './pages/CartPage';
import { LoginPage } from './pages/LoginPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { TestDashboard } from './pages/TestDashboard';
import { CartProvider } from './hooks/useCart';
import { WishlistProvider } from './hooks/useWishlist';
import { ThemeProvider } from './hooks/useTheme';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <ThemeProvider>
      <WishlistProvider>
        <CartProvider>
          <Router>
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
              <Routes>
                <Route path="/test-dashboard" element={<TestDashboard />} />
                <Route path="*" element={
                  <>
                    <Header onSearch={handleSearch} />
                    <Routes>
                      <Route path="/" element={<HomePage searchQuery={searchQuery} />} />
                      <Route path="/cart" element={<CartPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/checkout" element={<CheckoutPage />} />
                      <Route path="/order-success" element={
                        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
                          <div className="text-center">
                            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Order Successful!</h1>
                            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">Thank you for your purchase. We'll send you a confirmation email shortly.</p>
                            <button 
                              onClick={() => window.location.href = '/'}
                              className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
                            >
                              Continue Shopping
                            </button>
                          </div>
                        </div>
                      } />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </>
                } />
              </Routes>
            </div>
          </Router>
        </CartProvider>
      </WishlistProvider>
    </ThemeProvider>
  );
}

export default App;