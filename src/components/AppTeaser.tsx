/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Smartphone, Download, Star } from 'lucide-react';

export default function AppTeaser() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/5 rounded-[3rem] p-8 md:p-20 relative overflow-hidden border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <div className="w-16 h-16 bg-neon-purple rounded-full flex items-center justify-center mb-8 text-3xl shadow-neon">⚡</div>
              
              <h2 className="text-5xl md:text-7xl font-black italic uppercase leading-[0.9] mb-8 text-white tracking-tighter">
                SKIP <br />
                <span className="text-neon-purple">THE</span> <br />
                LINE.
              </h2>
              
              <p className="text-xl text-white/60 mb-12 max-w-md font-medium leading-relaxed">
                Download the NeonBite app and get a <span className="text-white font-bold">Free Baja Blast</span> on your first order. Early drops, faster checkout, more rewards.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <button className="flex-1 min-w-[160px] h-14 bg-black rounded-xl flex items-center justify-center border border-white/20 cursor-pointer hover:border-neon-purple transition-colors">
                  <span className="text-[10px] font-black uppercase tracking-widest">App Store</span>
                </button>
                <button className="flex-1 min-w-[160px] h-14 bg-black rounded-xl flex items-center justify-center border border-white/20 cursor-pointer hover:border-neon-purple transition-colors">
                  <span className="text-[10px] font-black uppercase tracking-widest">Google Play</span>
                </button>
              </div>

              <div className="p-6 bg-neon-pink/10 border border-neon-pink/20 rounded-2xl flex justify-between items-center max-w-md">
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase text-neon-pink tracking-widest mb-1">Points Progress</span>
                  <span className="text-sm font-bold">540 / 1000 to Free Reward</span>
                </div>
                <div className="w-12 h-12 bg-neon-pink rounded-full flex items-center justify-center text-xs font-black shadow-[0_0_15px_rgba(219,39,119,0.4)]">54%</div>
              </div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, type: 'spring' }}
                viewport={{ once: true }}
                className="relative z-10 mx-auto w-64 md:w-80"
              >
                <div className="aspect-[9/19] bg-black rounded-[3rem] border-[12px] border-black shadow-2xl overflow-hidden shadow-neon">
                  <div className="h-full w-full bg-gradient-to-br from-neon-purple/20 to-black p-6 flex flex-col">
                    <div className="h-4 w-1/3 bg-white/20 rounded-full mb-10"></div>
                    <div className="h-40 w-full bg-white/5 rounded-2xl mb-8 border border-white/10"></div>
                    <div className="flex-1 space-y-6">
                      <div className="h-4 w-full bg-white/10 rounded-full"></div>
                      <div className="h-4 w-5/6 bg-white/10 rounded-full"></div>
                    </div>
                    <div className="h-14 w-full bg-neon-purple rounded-xl shadow-lg mt-auto"></div>
                  </div>
                </div>
              </motion.div>
              
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-neon-purple/10 rounded-full blur-[120px]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
