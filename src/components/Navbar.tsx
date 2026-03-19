import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  User as UserIcon,
  Search,
  Menu,
  X,
  LogOut,
  Settings,
  ExternalLink
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signInWithRedirect, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

export const Navbar = () => {
  const { user, setUser, cart, toggleCart } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            setUser(userDoc.data() as any);
          } else {
            const newUser = {
              uid: firebaseUser.uid,
              email: firebaseUser.email || '',
              displayName: firebaseUser.displayName || '',
              photoURL: firebaseUser.photoURL || '',
              role: 'user',
              createdAt: new Date().toISOString(),
            };
            await setDoc(doc(db, 'users', firebaseUser.uid), newUser);
            setUser(newUser as any);
          }
        } catch (error) {
          console.error('User profile sync failed:', error);
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || '',
            photoURL: firebaseUser.photoURL || '',
            role: 'user',
          } as any);
        }
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, [setUser]);

  const getAuthErrorMessage = (code?: string) => {
    switch (code) {
      case 'auth/unauthorized-domain':
        return 'Add localhost to Firebase Auth Authorized domains in Firebase Console.';
      case 'auth/operation-not-allowed':
        return 'Enable Google sign-in in Firebase Console Authentication settings.';
      case 'auth/invalid-api-key':
        return 'Firebase API key is invalid. Check firebase-applet-config.json.';
      case 'auth/popup-closed-by-user':
        return 'Sign-in popup was closed before login finished.';
      default:
        return 'Sign-in failed. Please try again.';
    }
  };

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success('Welcome to LuxeCommerce!', {
        icon: 'Hi',
        style: { borderRadius: '12px', fontWeight: 'bold' }
      });
    } catch (error: any) {
      console.error('Login failed:', error);

      if (
        error.code === 'auth/popup-blocked' ||
        error.code === 'auth/cancelled-popup-request'
      ) {
        try {
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectError) {
          console.error('Redirect sign-in failed:', redirectError);
        }

        toast.error(
          (t) => (
            <div className="flex flex-col space-y-2">
              <p className="font-bold">Popup blocked</p>
              <p className="text-xs">Allow popups for this site or open the app in a new tab.</p>
              <button
                onClick={() => {
                  window.open(window.location.href, '_blank');
                  toast.dismiss(t.id);
                }}
                className="flex items-center space-x-1 text-[10px] bg-black text-white px-2 py-1 rounded-md w-fit"
              >
                <ExternalLink size={10} />
                <span>Open in New Tab</span>
              </button>
            </div>
          ),
          { duration: 7000 }
        );
      } else {
        toast.error(getAuthErrorMessage(error.code), {
          icon: '!',
          duration: 7000,
        });
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-display font-bold tracking-tighter text-black">
            LUXE<span className="text-emerald-600">.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Home</Link>
            <Link to="/shop" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Shop</Link>
            <Link to="/about" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">About</Link>
          </div>

          <div className="flex items-center space-x-5">
            <button className="p-2 text-gray-600 hover:text-black transition-colors">
              <Search size={20} />
            </button>

            <button
              onClick={toggleCart}
              className="p-2 text-gray-600 hover:text-black transition-colors relative"
            >
              <ShoppingBag size={20} />
              {cartItemsCount > 0 && (
                <span className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100 transition-colors">
                  <img
                    src={user.photoURL || 'https://picsum.photos/seed/user/100/100'}
                    alt={user.displayName}
                    className="w-8 h-8 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                  <div className="px-4 py-2 border-bottom border-gray-100">
                    <p className="text-xs font-semibold text-gray-900 truncate">{user.displayName}</p>
                    <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                  </div>
                  <Link to="/profile" className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
                    <UserIcon size={16} />
                    <span>Profile</span>
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
                      <Settings size={16} />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="text-sm font-semibold bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition-all"
              >
                Sign In
              </button>
            )}

            <button
              className="md:hidden p-2 text-gray-600 hover:text-black"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <Link to="/" className="block px-3 py-4 text-base font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg">Home</Link>
              <Link to="/shop" className="block px-3 py-4 text-base font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg">Shop</Link>
              <Link to="/about" className="block px-3 py-4 text-base font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-lg">About</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
