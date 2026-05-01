/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOrderNow: () => void;
}

export default function Hero({ onOrderNow }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with noise and gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(168,85,247,0.1),_transparent_70%)]"></div>
        <div className="absolute top-10 left-10 text-[180px] font-black leading-none opacity-5 select-none pointer-events-none italic tracking-tighter">
          CRAVE<br />BOLD
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-3 py-1 bg-white text-black text-[10px] font-black uppercase mb-6 tracking-widest">
              Limited Time Offer
            </span>
            
            <h1 className="text-7xl md:text-9xl font-black leading-[0.85] italic uppercase tracking-tighter mb-8 bg-clip-text">
              DOUBLE<br />
              <span className="text-neon-purple neon-glow-purple">VOLCANO</span><br />
              STACK.
            </h1>
            
            <p className="text-xl text-white/60 max-w-md mb-10 font-medium leading-relaxed">
              Layers of lava sauce, spicy beef, and double cheese. It's hot. It's loud. It's exactly what you need at 2 AM.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={onOrderNow}
                className="bg-white text-black px-10 py-5 rounded-xl font-black text-xl uppercase flex items-center justify-center gap-3 hover:scale-105 transition-transform"
              >
                Get the Stack <span className="text-sm opacity-50">$7.49</span>
              </button>
              <button className="border-2 border-white/20 px-10 py-5 rounded-xl font-black text-xl uppercase hover:bg-white/5 transition-colors">
                Explore Menu
              </button>
            </div>

            <div className="flex gap-10 border-t border-white/10 pt-10">
              <div className="flex flex-col">
                <span className="text-neon-purple font-black text-4xl italic-heavy">+12k</span>
                <span className="text-[10px] uppercase opacity-50 font-bold tracking-widest mt-1">Satisfied Cravers Today</span>
              </div>
              <div className="flex flex-col">
                <span className="text-neon-pink font-black text-4xl italic-heavy">24/7</span>
                <span className="text-[10px] uppercase opacity-50 font-bold tracking-widest mt-1">Delivery Everywhere</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
             {/* Floating elements */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-neon-purple/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-neon-pink/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 rounded-3xl overflow-hidden border-2 border-white/10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=1200" 
                alt="Signature Taco" 
                className="w-full h-auto transform hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-dark-bg/60 backdrop-blur-xl p-6 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-display text-2xl uppercase">Neon Supreme</h3>
                    <p className="text-xs uppercase tracking-widest text-neon-lime font-bold">Chef's Choice</p>
                  </div>
                  <p className="text-2xl font-display text-neon-purple">$3.49</p>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 bg-neon-pink text-white font-bold p-4 rounded-xl rotate-[-10deg] shadow-lg z-20"
            >
              FREE DELIVERY
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
