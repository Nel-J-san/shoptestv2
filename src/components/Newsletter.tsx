import React, { useState } from 'react';
import { Mail, Gift, X } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsVisible(false);
      }, 3000);
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm">
      <div className="bg-gradient-to-br from-blue-600 to-teal-500 text-white p-6 rounded-2xl shadow-2xl transform transition-all duration-300 hover:scale-105">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-2 right-2 p-1 hover:bg-white/20 rounded-full transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {!isSubscribed ? (
          <>
            <div className="flex items-center mb-4">
              <div className="bg-white/20 p-2 rounded-full mr-3">
                <Gift className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Get 20% Off!</h3>
                <p className="text-sm opacity-90">Subscribe to our newsletter</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/70" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-white text-blue-600 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Subscribe Now
              </button>
            </form>
          </>
        ) : (
          <div className="text-center">
            <div className="bg-white/20 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Gift className="h-8 w-8" />
            </div>
            <h3 className="font-bold text-lg mb-2">Welcome aboard!</h3>
            <p className="text-sm opacity-90">Check your email for your 20% discount code.</p>
          </div>
        )}
      </div>
    </div>
  );
};