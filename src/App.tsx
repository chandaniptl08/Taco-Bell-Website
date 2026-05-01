/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import PopularItems from './components/PopularItems';
import AppTeaser from './components/AppTeaser';
import Footer from './components/Footer';
import MenuPage from './components/MenuPage';
import DealsPage from './components/DealsPage';
import LocationsPage from './components/LocationsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero onOrderNow={() => setCurrentPage('menu')} />
            <CategoryGrid onCategoryClick={() => setCurrentPage('menu')} />
            <PopularItems />
            <AppTeaser />
          </motion.div>
        );
      case 'menu':
        return (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <MenuPage />
          </motion.div>
        );
      case 'deals':
        return (
          <motion.div
            key="deals"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <DealsPage />
          </motion.div>
        );
      case 'locations':
        return (
          <motion.div
            key="locations"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <LocationsPage />
          </motion.div>
        );
      default:
        return <div>404</div>;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg selection:bg-neon-purple selection:text-white overflow-x-hidden">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main>
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      <Footer />

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden">
        <button 
          onClick={() => setCurrentPage('menu')}
          className="w-full bg-gradient-neon text-white font-black text-xs py-4 rounded-2xl shadow-neon flex items-center justify-center animate-bounce-subtle uppercase tracking-widest"
        >
          Order Now
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 3s infinite ease-in-out;
        }
      `}} />
    </div>
  );
}
