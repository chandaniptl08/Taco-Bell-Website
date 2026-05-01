/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MENU_ITEMS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Plus } from 'lucide-react';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Tacos', 'Burritos', 'Combos', 'Drinks', 'Sides'];

  const filteredItems = MENU_ITEMS.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter mb-8 leading-[0.85]">
            THE <br /><span className="text-neon-purple neon-glow-purple">FULL LINEUP</span>
          </h1>
          
          <div className="flex flex-col lg:flex-row gap-6 justify-between items-center bg-white/5 p-6 rounded-3xl border border-white/10">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                      ? 'bg-white text-black shadow-neon' 
                      : 'bg-white/5 text-zinc-500 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
              <input 
                type="text" 
                placeholder="SEARCH CRAVINGS..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black border border-white/10 py-4 pl-12 pr-4 rounded-2xl focus:outline-none focus:border-neon-purple font-black uppercase tracking-widest text-[10px]"
              />
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-neon-purple/30 group flex flex-col p-3"
              >
                <div className="relative aspect-square overflow-hidden rounded-[1.8rem] bg-black/20">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {item.isPopular && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-neon-lime text-black text-[9px] font-black uppercase px-2 py-1 rounded">LEGEND</span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-lg font-black italic uppercase tracking-tighter mb-1">{item.name}</h3>
                    <p className="text-[10px] uppercase tracking-widest text-white/30 font-bold">{item.category} • {item.calories} CAL</p>
                  </div>
                  <p className="text-white/50 text-[10px] mb-6 leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <div className="flex justify-between items-center pt-4 border-t border-white/5">
                    <span className="text-lg font-black italic text-white">${item.price}</span>
                    <button className="bg-neon-purple text-white p-3 rounded-xl hover:bg-neon-purple/80 transition-colors shadow-neon">
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="py-32 text-center">
            <p className="text-3xl font-display uppercase text-zinc-700">No cravings found...</p>
            <p className="text-zinc-500 mt-4 font-heading">Try searching for something else, like "Neon Supreme".</p>
          </div>
        )}
      </div>
    </div>
  );
}
