import React, { useState } from 'react';
import { Star, ShoppingCart, Eye, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useStore } from '../store';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useStore();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to bag!`, {
      icon: '🛍️',
      style: {
        borderRadius: '12px',
        background: '#fff',
        color: '#000',
        fontWeight: 'bold',
      },
    });
  };

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist', {
      icon: isWishlisted ? '💔' : '❤️',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-2xl p-2 transition-all hover:shadow-xl hover:shadow-black/5"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-[4/5] w-full bg-gray-50 rounded-xl overflow-hidden relative">
          <img
            src={product.images[0] || `https://picsum.photos/seed/${product.id}/600/800`}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          
          {/* Overlay Actions */}
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
            <button 
              onClick={handleAddToCart}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-emerald-600 hover:text-white"
              title="Add to Cart"
            >
              <ShoppingCart size={18} />
            </button>
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 hover:bg-black hover:text-white" title="Quick View">
              <Eye size={18} />
            </div>
          </div>

          {/* Wishlist Button */}
          <button 
            onClick={toggleWishlist}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all ${
              isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white/80 backdrop-blur-sm text-gray-400 hover:text-red-500'
            }`}
          >
            <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
          </button>

          {product.stock < 5 && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
              Low Stock
            </div>
          )}
        </div>

        <div className="mt-4 px-2 pb-2 space-y-1">
          <div className="flex justify-between items-start">
            <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </div>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">{product.category}</p>
          
          <div className="flex items-center justify-between pt-1">
            <div className="flex flex-col">
              {product.discountPrice ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold text-emerald-600">${product.discountPrice.toFixed(2)}</span>
                  <span className="text-xs text-gray-400 line-through">${product.price.toFixed(2)}</span>
                </div>
              ) : (
                <span className="text-sm font-bold text-gray-900">${product.price.toFixed(2)}</span>
              )}
            </div>
            
            <div className="flex items-center space-x-1">
              <div className="flex items-center text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={10} 
                    fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                    className={i < Math.floor(product.rating) ? "" : "text-gray-100"}
                  />
                ))}
              </div>
              <span className="text-[10px] text-gray-400 font-medium">({product.reviewsCount})</span>
            </div>
          </div>
          
          <p className="text-[11px] text-gray-500 line-clamp-1 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {product.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};
