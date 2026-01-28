import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const CategoryMenu = () => {
  const { t, i18n } = useTranslation();
  const { categoryId } = useParams();
  const [categories, setCategories] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get('/api/categories');
      setCategories(res.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      // Use default categories if API fails
      setCategories([
        { _id: 'home', slug: 'home', name: 'Home', nameUz: 'Bosh sahifa', nameRu: 'Главная' },
        { _id: '1', slug: 'fashion-illustration', name: 'Fashion illustration', nameUz: 'Fashion illustration', nameRu: 'Fashion иллюстрация' },
        { _id: '2', slug: 'amaliy-sanat', name: 'Amaliy san\'at', nameUz: 'Amaliy san\'at', nameRu: 'Прикладное искусство' },
        { _id: '3', slug: 'grafika', name: 'Grafika', nameUz: 'Grafika', nameRu: 'Графика' },
        { _id: '4', slug: 'haykaltaroshlik', name: 'Haykaltaroshlik', nameUz: 'Haykaltaroshlik', nameRu: 'Скульптура' },
        { _id: '5', slug: 'temirchilik', name: 'Temirchilik', nameUz: 'Temirchilik', nameRu: 'Кузнечное дело' },
        { _id: '6', slug: 'kulolchilik', name: 'Kulolchilik', nameUz: 'Kulolchilik', nameRu: 'Гончарное дело' },
        { _id: '7', slug: 'zardozlik', name: 'Zardo\'zlik va kashtachilik', nameUz: 'Zardo\'zlik va kashtachilik', nameRu: 'Золотое шитье и вышивка' },
        { _id: '8', slug: 'yogoch-oymakorligi', name: 'Yog\'och o\'ymakorligi', nameUz: 'Yog\'och o\'ymakorligi', nameRu: 'Резьба по дереву' },
      ]);
    }
  };

  const getCategoryName = (category) => {
    const lang = i18n.language;
    if (lang === 'uz') return category.nameUz || category.name;
    if (lang === 'ru') return category.nameRu || category.name;
    return category.name;
  };

  if (categories.length === 0) {
    return null;
  }

  return (
    <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 sticky top-16 z-40 shadow-md dark:shadow-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center overflow-x-auto py-4 scrollbar-hide">
          {categories.map((category, index) => {
            const isHome = category.slug === 'home';
            const isActive = isHome ? !categoryId : category._id === categoryId;
            
            return (
              <React.Fragment key={category._id}>
                {/* Separator - bulim-bulim ko'rinishi uchun */}
                {index > 0 && (
                  <div className="h-8 w-px bg-gray-300 dark:bg-gray-600 mx-2 flex-shrink-0"></div>
                )}
                
                <Link
                  to={isHome ? '/' : `/category/${category._id}`}
                  onMouseEnter={() => setHoveredId(category._id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="relative whitespace-nowrap flex-shrink-0"
                >
                  <motion.div
                    animate={{
                      scale: hoveredId === category._id ? 1.05 : isActive ? 1.03 : 1,
                      y: hoveredId === category._id ? -2 : 0,
                    }}
                    transition={{ duration: 0.2, type: "spring" }}
                    className={`relative px-5 py-2.5 rounded-xl transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500 via-blue-500 to-teal-500 text-white font-bold shadow-lg'
                        : hoveredId === category._id
                        ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 font-semibold'
                        : 'text-gray-800 dark:text-white font-medium'
                    }`}
                  >
                    <span className="relative z-10">{getCategoryName(category)}</span>
                    
                    {/* Active indicator - gradient underline */}
                    {isActive && (
                      <motion.div
                        layoutId="activeCategoryIndicator"
                        className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    
                    {/* Hover effect - background */}
                    {hoveredId === category._id && !isActive && (
                      <motion.div
                        className="absolute inset-0 bg-blue-50 dark:bg-blue-900/30 rounded-xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </motion.div>
                </Link>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryMenu;
