/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const CATEGORIES = [
  { name: 'Tacos', icon: '🌮', color: 'bg-neon-purple' },
  { name: 'Burritos', icon: '🌯', color: 'bg-neon-pink' },
  { name: 'Combos', icon: '🍱', color: 'bg-neon-lime' },
  { name: 'Drinks', icon: '🥤', color: 'bg-neon-cyan' },
];

interface CategoryGridProps {
  onCategoryClick: (cat: string) => void;
}

export default function CategoryGrid({ onCategoryClick }: CategoryGridProps) {
  return (
    <section className="py-24 bg-dark-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-neon-purple mb-4">Browse by category</h2>
            <h3 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter">Pick your <br /> <span className="text-white/30">vibe</span></h3>
          </div>
          <button className="text-[10px] font-black uppercase tracking-widest border-b-2 border-white/10 hover:border-neon-purple transition-all pb-1 mt-6 md:mt-0">View Full Menu</button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => onCategoryClick(cat.name)}
              className="group cursor-pointer relative overflow-hidden rounded-[2.5rem] aspect-square bg-white/5 border border-white/5 hover:border-white/20 transition-all"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 transition-all">
                <span className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500 ease-out">{cat.icon}</span>
                <p className="text-xl font-black italic uppercase tracking-tighter text-white">{cat.name}</p>
                <div className="w-8 h-1 bg-neon-purple/20 mt-4 group-hover:w-16 group-hover:bg-neon-purple transition-all duration-500"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
