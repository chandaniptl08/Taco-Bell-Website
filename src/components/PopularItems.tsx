/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MENU_ITEMS } from '../data';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

export default function PopularItems() {
  const popular = MENU_ITEMS.filter(item => item.isPopular);

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h2 className="text-xs font-black uppercase tracking-[0.4em] text-neon-pink mb-4">Fan Favorites</h2>
          <h3 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter">Late Night <br /><span className="text-white/30">Legends</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popular.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-white/10 transition-all group p-4"
            >
              <div className="relative h-64 overflow-hidden rounded-[1.8rem]">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-neon-pink text-white text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">HOT</span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-black uppercase italic tracking-tighter leading-tight">{item.name}</h3>
                  <p className="text-lg font-black text-neon-purple italic">${item.price}</p>
                </div>
                <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-4">
                  {item.calories} Cal • {item.category}
                </p>
                <p className="text-white/60 text-xs leading-relaxed mb-8 font-medium line-clamp-2">
                  {item.description}
                </p>
                <button className="w-full h-12 bg-white/5 hover:bg-white text-white hover:text-black font-black text-xs uppercase tracking-widest rounded-xl transition-all border border-white/10 hover:border-white">
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
