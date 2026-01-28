import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import {
  Sun,
  Moon,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
  LogIn,
  UserPlus,
  LogOut
} from 'lucide-react';
import axios from 'axios';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [favoritesCount, setFavoritesCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (user) {
      fetchFavoritesCount();
    }
  }, [user]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchFavoritesCount = async () => {
    try {
      const res = await axios.get('/api/favorites');
      setFavoritesCount(res.data.length);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    }
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const navLinks = [
    { path: '/', label: t('home') || 'Home' },
    { path: '/category/all', label: t('categories') || 'Categories' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-gray-100 dark:bg-[#0A1A2F]/95 backdrop-blur-md shadow-lg dark:shadow-2xl border-b border-gray-300 dark:border-gray-800'
            : 'bg-gray-100 dark:bg-[#0A1A2F] backdrop-blur-sm shadow-sm dark:shadow-none border-b border-gray-300 dark:border-gray-800'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Left: Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <span className="text-2xl font-bold text-gray-800 dark:text-white group-hover:text-[#F2C94C] dark:group-hover:text-[#F2C94C] transition-colors duration-300">
                  🎨
                </span>
                <span className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white group-hover:text-[#F2C94C] dark:group-hover:text-[#F2C94C] transition-colors duration-300 ml-2">
                  ArtShop
                </span>
                <motion.div
                  className="absolute -bottom-1 left-0 h-0.5 bg-[#F2C94C]"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </Link>

            {/* Center: Navigation Menu - Desktop */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-4 py-2 group"
                >
                  <motion.span
                    className={`text-sm font-semibold transition-colors duration-300 ${
                      isActive(link.path)
                        ? 'text-[#F2C94C] dark:text-[#F2C94C]'
                        : 'text-gray-800 dark:text-white hover:text-[#F2C94C] dark:hover:text-[#F2C94C]'
                    }`}
                    whileHover={{ scale: 1.05 }}
                  >
                    {link.label}
                  </motion.span>
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                      isActive(link.path) ? 'bg-[#F2C94C]' : 'bg-[#F2C94C]'
                    }`}
                    initial={{ scaleX: isActive(link.path) ? 1 : 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                    style={{ originX: 0 }}
                  />
                </Link>
              ))}
            </div>

            {/* Right: Actions - Desktop */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="p-2.5 rounded-lg bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 border border-gray-300 dark:border-white/10 hover:border-[#F2C94C]/30 dark:hover:border-[#F2C94C]/30 transition-all duration-300 text-gray-800 dark:text-white hover:text-[#F2C94C] dark:hover:text-[#F2C94C]"
                aria-label="Toggle theme"
              >
                {darkMode ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </motion.button>

              {/* Favorites */}
              {user && (
                <Link to="/favorites">
                  <motion.div
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative p-2.5 rounded-lg bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 border border-gray-300 dark:border-white/10 hover:border-[#F2C94C]/30 dark:hover:border-[#F2C94C]/30 transition-all duration-300 text-gray-800 dark:text-white hover:text-[#F2C94C] dark:hover:text-[#F2C94C]"
                  >
                    <Heart className="w-5 h-5" />
                    {favoritesCount > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 bg-[#F2C94C] text-[#0A1A2F] text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg"
                      >
                        {favoritesCount > 9 ? '9+' : favoritesCount}
                      </motion.span>
                    )}
                  </motion.div>
                </Link>
              )}

              {/* Cart */}
              <Link to="/cart">
                <motion.div
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#F2C94C]/30 transition-all duration-300 text-white hover:text-[#F2C94C]"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {getTotalItems() > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-[#F2C94C] text-[#0A1A2F] text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg"
                    >
                      {getTotalItems() > 9 ? '9+' : getTotalItems()}
                    </motion.span>
                  )}
                </motion.div>
              </Link>

              {/* User Menu / Auth */}
              {user ? (
                <div className="flex items-center space-x-2">
                  {(user.role === 'admin' || user.isAdmin) && (
                    <Link to="/admin">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-[#F2C94C]/10 dark:bg-[#F2C94C]/10 hover:bg-[#F2C94C]/20 dark:hover:bg-[#F2C94C]/20 text-[#F2C94C] dark:text-[#F2C94C] rounded-lg transition-all duration-300 font-semibold text-sm border border-[#F2C94C]/30 dark:border-[#F2C94C]/30 hover:border-[#F2C94C]/50 dark:hover:border-[#F2C94C]/50"
                      >
                        {t('admin') || 'Admin'}
                      </motion.button>
                    </Link>
                  )}
                  <div className="relative group">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2.5 rounded-lg bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 border border-gray-300 dark:border-white/10 hover:border-[#F2C94C]/30 dark:hover:border-[#F2C94C]/30 transition-all duration-300 text-gray-800 dark:text-white hover:text-[#F2C94C] dark:hover:text-[#F2C94C]"
                    >
                      <User className="w-5 h-5" />
                    </motion.button>
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-[#0A1A2F]/98 backdrop-blur-md rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-300 dark:border-[#F2C94C]/20 overflow-hidden">
                      <div className="px-4 py-3 border-b border-gray-200 dark:border-white/10">
                        <p className="text-gray-800 dark:text-white font-semibold text-sm">
                          {user.name || user.email}
                        </p>
                        <p className="text-gray-600 dark:text-white text-xs mt-1">
                          {user.email}
                        </p>
                      </div>
                      <Link
                        to="/orders"
                        className="block px-4 py-2 text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-[#F2C94C]/10 hover:text-[#F2C94C] dark:hover:text-[#F2C94C] transition-colors text-sm"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {t('orders') || 'My Orders'}
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-[#F2C94C]/10 hover:text-[#F2C94C] dark:hover:text-[#F2C94C] transition-colors text-sm flex items-center space-x-2"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t('logout') || 'Logout'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link to="/login">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 text-gray-800 dark:text-white hover:text-[#F2C94C] dark:hover:text-[#F2C94C] transition-colors duration-300 font-semibold text-sm flex items-center space-x-2"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>{t('login') || 'Login'}</span>
                    </motion.button>
                  </Link>
                  <Link to="/register">
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-5 py-2.5 bg-[#F2C94C] hover:bg-[#F2C94C]/90 text-[#0A1A2F] rounded-lg transition-all duration-300 font-bold text-sm shadow-lg hover:shadow-xl hover:shadow-[#F2C94C]/30 flex items-center space-x-2"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>{t('register') || 'Register'}</span>
                    </motion.button>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-800 dark:text-white"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Slide Menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-[#0A1A2F] shadow-2xl z-50 lg:hidden overflow-y-auto"
              style={{
                boxShadow: '-10px 0 40px rgba(242, 201, 76, 0.2)',
              }}
            >
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                  <span className="text-xl font-bold text-white">
                    🎨 ArtShop
                  </span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>

                {/* Mobile Navigation Links */}
                <div className="flex-1 px-4 py-6 space-y-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-4 py-3 rounded-lg transition-all duration-300 ${
                          isActive(link.path)
                            ? 'bg-[#F2C94C]/20 text-[#F2C94C] border border-[#F2C94C]/30'
                            : 'text-white hover:bg-white/5 hover:text-[#F2C94C]'
                        }`}
                      >
                        <span className="font-semibold">{link.label}</span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Mobile Actions */}
                <div className="p-4 space-y-3 border-t border-white/10">
                  {/* Theme Toggle */}
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleTheme}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white hover:text-[#F2C94C] transition-all duration-300 dark:bg-gray-800/50 dark:border-gray-700"
                  >
                    <span className="font-semibold">
                      {darkMode ? 'Dark Mode' : 'Light Mode'}
                    </span>
                    {darkMode ? (
                      <Moon className="w-5 h-5" />
                    ) : (
                      <Sun className="w-5 h-5" />
                    )}
                  </motion.button>

                  {/* Favorites */}
                  {user && (
                    <Link
                      to="/favorites"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white hover:text-[#F2C94C] transition-all duration-300"
                    >
                      <div className="flex items-center space-x-3">
                        <Heart className="w-5 h-5" />
                        <span className="font-semibold">
                          {t('favorites') || 'Favorites'}
                        </span>
                      </div>
                      {favoritesCount > 0 && (
                        <span className="bg-[#F2C94C] text-[#0A1A2F] text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                          {favoritesCount > 9 ? '9+' : favoritesCount}
                        </span>
                      )}
                    </Link>
                  )}

                  {/* Cart */}
                  <Link
                    to="/cart"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white hover:text-[#F2C94C] transition-all duration-300"
                  >
                    <div className="flex items-center space-x-3">
                      <ShoppingCart className="w-5 h-5" />
                      <span className="font-semibold">
                        {t('cart') || 'Cart'}
                      </span>
                    </div>
                    {getTotalItems() > 0 && (
                      <span className="bg-[#F2C94C] text-[#0A1A2F] text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                        {getTotalItems() > 9 ? '9+' : getTotalItems()}
                      </span>
                    )}
                  </Link>

                  {/* User Section */}
                  {user ? (
                    <>
                      <div className="px-4 py-3 border-t border-white/10 mt-3">
                        <p className="text-white font-semibold text-sm">
                          {user.name || user.email}
                        </p>
                        <p className="text-white/60 text-xs mt-1">
                          {user.email}
                        </p>
                      </div>
                      {(user.role === 'admin' || user.isAdmin) && (
                        <Link
                          to="/admin"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-4 py-3 rounded-lg bg-[#F2C94C]/10 hover:bg-[#F2C94C]/20 text-[#F2C94C] border border-[#F2C94C]/30 transition-all duration-300 text-center font-semibold"
                        >
                          {t('admin') || 'Admin Panel'}
                        </Link>
                      )}
                      <Link
                        to="/orders"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white hover:text-[#F2C94C] transition-all duration-300 text-center font-semibold"
                      >
                        {t('orders') || 'My Orders'}
                      </Link>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={handleLogout}
                        className="w-full px-4 py-3 rounded-lg bg-white/5 hover:bg-red-500/20 text-white hover:text-red-400 border border-white/10 hover:border-red-500/30 transition-all duration-300 font-semibold flex items-center justify-center space-x-2"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>{t('logout') || 'Logout'}</span>
                      </motion.button>
                    </>
                  ) : (
                    <div className="space-y-2 mt-3">
                      <Link
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white hover:text-[#F2C94C] border border-white/10 transition-all duration-300 text-center font-semibold"
                      >
                        {t('login') || 'Login'}
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-4 py-3 rounded-lg bg-[#F2C94C] hover:bg-[#F2C94C]/90 text-[#0A1A2F] transition-all duration-300 text-center font-bold shadow-lg"
                      >
                        {t('register') || 'Register'}
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from going under fixed navbar */}
      <div className="h-20" />
    </>
  );
};

export default Navbar;
