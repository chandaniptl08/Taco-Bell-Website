/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LOCATIONS } from '../data';
import { motion } from 'motion/react';
import { MapPin, Navigation, Clock, Phone } from 'lucide-react';

export default function LocationsPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* List */}
          <div className="lg:col-span-5">
            <div className="mb-12">
              <h1 className="text-6xl md:text-8xl font-display uppercase mb-8">Find Your <br /><span className="text-neon-lime neon-glow-lime">Beacon</span></h1>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="ZIP CODE OR CITY" 
                  className="w-full bg-dark-surface border border-white/10 py-5 px-6 rounded-2xl focus:border-neon-lime outline-none font-display text-xl uppercase tracking-widest"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-neon-lime text-dark-bg p-3 rounded-xl">
                  <Navigation size={20} />
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {LOCATIONS.map((loc, idx) => (
                <motion.div
                  key={loc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-dark-surface p-8 rounded-3xl border border-white/5 hover:border-neon-lime/30 group cursor-pointer transition-all"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-display uppercase mb-1">{loc.name}</h3>
                      <p className="text-zinc-500 font-heading">{loc.address}, {loc.city}</p>
                    </div>
                    <span className="text-neon-lime font-display text-sm whitespace-nowrap">{loc.distance}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div className="flex items-center text-xs uppercase tracking-widest text-zinc-400 font-bold">
                      <Clock size={14} className="mr-2 text-neon-lime" /> OPEN 24/7
                    </div>
                    <div className="flex items-center text-xs uppercase tracking-widest text-zinc-400 font-bold">
                      <Phone size={14} className="mr-2 text-neon-lime" /> 555-0123
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 bg-neon-lime text-dark-bg font-bold py-3 px-6 rounded-xl text-sm uppercase tracking-widest hover:opacity-90 transition-opacity">
                      ORDER HERE
                    </button>
                    <button className="bg-white/5 text-white p-3 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                      <Navigation size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Conceptual Map */}
          <div className="lg:col-span-7 h-[600px] lg:h-auto min-h-[400px] relative rounded-[3rem] overflow-hidden border border-white/10 bg-dark-bg flex items-center justify-center">
             {/* Map Placeholder Graphic */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,_transparent_20%,_#000_100%),_repeating-linear-gradient(45deg,_rgba(139,92,246,0.1)_0px,_rgba(139,92,246,0.1)_1px,_transparent_1px,_transparent_20px)]"></div>
            </div>
            
            <div className="relative flex flex-col items-center">
              <div className="w-24 h-24 bg-neon-lime/20 rounded-full flex items-center justify-center animate-pulse mb-6">
                <MapPin size={48} className="text-neon-lime" />
              </div>
              <p className="text-zinc-500 font-display text-xl uppercase tracking-widest">MAP INTERFACE READY</p>
              <p className="text-zinc-600 font-heading text-sm mt-2">Integrating with Map Services...</p>
            </div>

            {/* Float Floating Marker */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-1/3 left-1/3 p-3 bg-neon-purple rounded-full shadow-[0_0_20px_rgba(139,92,246,0.5)] z-10"
            >
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
