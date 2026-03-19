import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { products as initialLocalProducts } from '../data/products';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Database } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>(initialLocalProducts.slice(0, 8));
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(8));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setFeaturedProducts(products);
      }
    } catch (error) {
      console.error('Error fetching products from Firestore:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const seedData = async () => {
    try {
      toast.loading('Seeding products...');
      for (const product of initialLocalProducts) {
        const { id, ...productData } = product;
        await addDoc(collection(db, 'products'), productData);
      }
      toast.dismiss();
      toast.success('Products seeded successfully!');
      fetchProducts();
    } catch (error) {
      console.error('Error seeding data:', error);
      toast.error('Failed to seed data. Check console.');
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-gray-50">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-widest mb-6">
              New Collection 2026
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold text-black leading-[0.9] tracking-tighter mb-8">
              Elevate Your <br />
              <span className="text-emerald-600 italic">Lifestyle.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-10 max-w-lg leading-relaxed">
              Discover our curated selection of premium essentials designed for the modern individual. Quality meets timeless design.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link 
                to="/shop"
                className="bg-black text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-gray-800 transition-all group shadow-xl shadow-black/10"
              >
                <span>Shop Collection</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="px-10 py-5 rounded-2xl font-bold border-2 border-black hover:bg-black hover:text-white transition-all">
                Our Story
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[10%] top-[20%] hidden xl:block"
        >
          <div className="bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 flex items-center space-x-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
              <Sparkles size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Premium Quality</p>
              <p className="text-sm font-bold text-black">Handcrafted Items</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-black">
                <Truck size={32} />
              </div>
              <h3 className="text-xl font-display font-bold">Fast Delivery</h3>
              <p className="text-gray-500 text-sm max-w-xs">Free worldwide shipping on all orders over $150. Tracked and insured.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-black">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-display font-bold">Secure Payment</h3>
              <p className="text-gray-500 text-sm max-w-xs">Your security is our priority. We use industry-standard encryption.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-black">
                <Sparkles size={32} />
              </div>
              <h3 className="text-xl font-display font-bold">Premium Support</h3>
              <p className="text-gray-500 text-sm max-w-xs">Our dedicated team is here to help you 24/7 with any inquiries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-display font-bold tracking-tight mb-4">Featured Products</h2>
              <p className="text-gray-500">Discover our most loved pieces from the new season.</p>
            </div>
            <Link to="/shop" className="text-sm font-bold text-emerald-600 hover:underline flex items-center space-x-1">
              <span>View All Shop</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {featuredProducts.length === 0 && !loading && (
            <div className="flex justify-center mb-8">
              <button 
                onClick={seedData}
                className="flex items-center space-x-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-50 transition-colors"
              >
                <Database size={14} />
                <span>Seed Sample Data</span>
              </button>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-4 animate-pulse">
                  <div className="aspect-[4/5] bg-gray-200 rounded-2xl" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
              <p className="text-gray-400 font-medium">No products found. Check back soon!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
