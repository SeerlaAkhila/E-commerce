import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Cart } from './components/Cart';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'motion/react';

// Placeholder pages
const Admin = () => <div className="pt-32 px-8">Admin Dashboard coming soon...</div>;
const Profile = () => <div className="pt-32 px-8">User Profile coming soon...</div>;

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-gray-900">
        <Toaster position="bottom-right" />
        <Navbar />
        <Cart />
        
        <main>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </AnimatePresence>
        </main>

        <footer className="bg-black text-white py-20 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="space-y-6">
                <Link to="/" className="text-2xl font-display font-bold tracking-tighter">
                  LUXE<span className="text-emerald-600">.</span>
                </Link>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Redefining modern luxury through curated essentials and timeless design. Join our journey.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Shop</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li><Link to="/shop" className="hover:text-white transition-colors">All Products</Link></li>
                  <li><Link to="/shop?cat=new" className="hover:text-white transition-colors">New Arrivals</Link></li>
                  <li><Link to="/shop?cat=featured" className="hover:text-white transition-colors">Featured</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Support</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                  <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                  <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping</Link></li>
                  <li><Link to="/returns" className="hover:text-white transition-colors">Returns</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Newsletter</h4>
                <p className="text-gray-400 text-sm mb-4">Subscribe to receive updates and exclusive offers.</p>
                <div className="flex">
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    className="bg-white/10 border-none rounded-l-xl px-4 py-3 text-sm focus:ring-1 focus:ring-emerald-600 w-full"
                  />
                  <button className="bg-emerald-600 px-4 py-3 rounded-r-xl hover:bg-emerald-700 transition-colors">
                    Join
                  </button>
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-500 text-xs">© 2026 LuxeCommerce. All rights reserved.</p>
              <div className="flex space-x-6 text-gray-500 text-xs">
                <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
                <Link to="/terms" className="hover:text-white">Terms of Service</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
