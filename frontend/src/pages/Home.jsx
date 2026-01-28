import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import WorksGallery from '../components/WorksGallery';
import AIAssistant from '../components/AIAssistant';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full">
      {/* Hero Section - Premium Design */}
      <div className="relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Base Gradient Background */}
        <div className="absolute inset-0 bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:via-blue-900 dark:to-cyan-800"></div>
        
        {/* Traditional Uzbek Pattern Overlay - Subtle */}
        <div 
          className="absolute inset-0 opacity-[0.08] dark:opacity-[0.08] opacity-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='uzbek-pattern' x='0' y='0' width='100' height='100' patternUnits='userSpaceOnUse'%3E%3Cpath d='M0 0L50 0L50 50L0 50Z' fill='none' stroke='%23FCD34D' stroke-width='0.5' opacity='0.3'/%3E%3Cpath d='M25 0L25 50M0 25L50 25' stroke='%23FCD34D' stroke-width='0.3' opacity='0.2'/%3E%3Ccircle cx='25' cy='25' r='8' fill='none' stroke='%23FCD34D' stroke-width='0.4' opacity='0.25'/%3E%3Cpath d='M12 12L38 38M38 12L12 38' stroke='%23FCD34D' stroke-width='0.2' opacity='0.2'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23uzbek-pattern)'/%3E%3C/svg%3E")`,
            backgroundSize: '200px 200px',
          }}
        ></div>

        {/* Gradient Overlay - Navy to Cyan */}
        <div className="absolute inset-0 bg-transparent dark:bg-gradient-to-br dark:from-slate-900/95 dark:via-blue-900/90 dark:to-cyan-700/85"></div>
        
        {/* Decorative Ornamental Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 opacity-10 hidden dark:block">
          <svg viewBox="0 0 100 100" className="w-full h-full text-amber-300">
            <path d="M50 10 L60 40 L90 40 L65 60 L75 90 L50 70 L25 90 L35 60 L10 40 L40 40 Z" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute bottom-20 right-10 w-40 h-40 opacity-10 rotate-180 hidden dark:block">
          <svg viewBox="0 0 100 100" className="w-full h-full text-amber-300">
            <path d="M50 10 L60 40 L90 40 L65 60 L75 90 L50 70 L25 90 L35 60 L10 40 L40 40 Z" fill="currentColor" />
          </svg>
        </div>

        {/* Animated Light Rays */}
        <div className="absolute inset-0 overflow-hidden hidden dark:block">
          <motion.div
            className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-radial from-amber-400/20 via-amber-300/10 to-transparent rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-radial from-cyan-400/20 via-cyan-300/10 to-transparent rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Icon with Glow Effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.1, type: "spring" }}
              className="inline-block mb-6"
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-amber-400/20 dark:bg-amber-400/30 rounded-full blur-2xl"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <span className="relative text-7xl md:text-9xl block">🎨</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-gray-900 dark:text-white mb-6 drop-shadow-2xl tracking-tight"
              style={{
                fontFamily: "'Playfair Display', 'Georgia', serif",
                letterSpacing: '-0.02em',
              }}
            >
              <span className="bg-gradient-to-r from-gray-900 via-amber-600 to-cyan-700 dark:from-white dark:via-amber-50 dark:to-cyan-100 bg-clip-text text-transparent">
                San'at va Hunarmandchilik
              </span>
            </motion.h1>

            {/* Decorative Line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '200px' }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mx-auto h-1 bg-gradient-to-r from-transparent via-amber-500 dark:via-amber-400 to-transparent mb-8"
            />

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl lg:text-3xl text-gray-700 dark:text-white mb-12 font-light max-w-3xl mx-auto leading-relaxed"
            >
              Professional san'at asarlari va hunarmandchilik mahsulotlarini kashf eting
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center bg-white dark:bg-transparent rounded-3xl p-8 md:p-12 shadow-xl dark:shadow-none border border-gray-200 dark:border-transparent"
            >
              <Link to="/category/all">
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative px-10 py-5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 text-gray-900 dark:text-white rounded-xl font-bold text-lg md:text-xl shadow-lg hover:shadow-xl hover:shadow-amber-400/50 dark:shadow-amber-400/30 transition-all duration-300 overflow-hidden border border-amber-300 dark:border-amber-500/30"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <span className="text-2xl">🛍️</span>
                    <span>Mahsulotlarni Ko'rish</span>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />
                </motion.button>
              </Link>
              
              <Link to="/register">
                <motion.button
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative px-10 py-5 bg-white dark:bg-white/10 backdrop-blur-md text-gray-800 dark:text-white border-2 border-amber-500 dark:border-amber-400/50 rounded-xl font-bold text-lg md:text-xl shadow-lg dark:shadow-xl hover:shadow-xl hover:shadow-amber-400/30 dark:hover:shadow-amber-400/20 hover:bg-amber-50 dark:hover:bg-white/20 hover:border-amber-600 dark:hover:border-amber-400 transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <motion.span
                      className="text-2xl"
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    >
                      ✨
                    </motion.span>
                    <span>Ro'yxatdan O'tish</span>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-amber-400/20 via-cyan-400/20 to-amber-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Premium Decorative Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0 z-0 hidden dark:block">
          <svg 
            className="relative block w-full h-24 md:h-32" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(15, 23, 42, 0.98)" />
                <stop offset="50%" stopColor="rgba(30, 58, 138, 0.95)" />
                <stop offset="100%" stopColor="rgba(14, 116, 144, 0.9)" />
              </linearGradient>
            </defs>
            <path 
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-49,258-45.67C1042.09,4.07,1121,47.22,1200,88.86V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" 
              fill="url(#wave-gradient)"
            />
            <path 
              d="M0,60 Q300,40 600,60 T1200,60 L1200,120 L0,120 Z" 
              fill="rgba(252, 211, 77, 0.05)"
            />
          </svg>
        </div>
        {/* Light Mode Bottom Border */}
        <div className="absolute bottom-0 left-0 right-0 z-0 block dark:hidden h-1 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Works Gallery Section */}
        <WorksGallery />

        {/* AI Assistant Section */}
        <div className="mt-12">
          <AIAssistant />
        </div>
      </div>
    </div>
  );
};

export default Home;
