/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DEALS } from '../data';
import { motion } from 'motion/react';
import { Ticket, Copy, Zap } from 'lucide-react';

export default function DealsPage() {
  return (
    <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h1 className="text-6xl md:text-8xl font-display uppercase mb-8">Score the <br /><span className="text-neon-pink neon-glow-pink">Big Deals</span></h1>
          <p className="text-xl text-zinc-400 font-heading max-w-2xl">
            Don't pay full price for flavor. Our latest offers, flash deals, and rewards for being part of the Neon Crew.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {DEALS.map((deal, idx) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative bg-dark-surface rounded-[3rem] overflow-hidden group shadow-xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-64 md:h-96 overflow-hidden">
                  <img 
                    src={deal.image} 
                    alt={deal.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent"></div>
                  <div className="absolute top-6 left-6">
                    <span className="bg-neon-pink text-white font-black text-xs uppercase px-4 py-2 rounded-full tracking-widest shadow-lg">
                      {deal.badge || 'PROMO'}
                    </span>
                  </div>
                </div>
                <div className="p-10 flex flex-col justify-center">
                  <div className="mb-2 flex items-center text-neon-pink font-display uppercase tracking-widest text-sm">
                    <Zap size={14} className="mr-2" /> Flash Deal
                  </div>
                  <h3 className="text-3xl md:text-4xl font-display uppercase leading-tight mb-4">{deal.title}</h3>
                  <p className="text-zinc-400 text-sm mb-8 font-heading领先">
                    {deal.description}
                  </p>
                  
                  {deal.code ? (
                    <div className="space-y-4">
                      <div className="bg-white/5 border border-dashed border-white/20 p-4 rounded-2xl flex items-center justify-between">
                        <div>
                          <p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">PROMO CODE</p>
                          <p className="text-xl font-display tracking-widest text-white">{deal.code}</p>
                        </div>
                        <button className="text-neon-pink hover:text-white transition-colors">
                          <Copy size={20} />
                        </button>
                      </div>
                      <button className="w-full bg-neon-pink py-4 rounded-xl font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:opacity-90 transition-opacity">
                        REDEEM NOW
                      </button>
                    </div>
                  ) : (
                    <button className="w-full bg-white text-dark-bg py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-neon-lime transition-colors">
                      VIEW DETAILS
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Gamification / Rewards Teaser */}
        <div className="mt-24 p-12 bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 rounded-[4rem] border border-white/10 text-center">
          <div className="w-20 h-20 bg-neon-purple rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <Ticket size={40} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-display uppercase mb-6">Want more <span className="text-white">Neon Points?</span></h2>
          <p className="text-lg text-zinc-400 font-heading max-w-xl mx-auto mb-10">
            Earn 10 points for every $1 spent. Redeem for free tacos, secret merch, and more. 
            Members eat better.
          </p>
          <button className="bg-neon-purple hover:bg-neon-purple/90 text-white font-black py-4 px-12 rounded-2xl shadow-xl transition-all uppercase tracking-widest">
            JOIN THE REWARDS CREW
          </button>
        </div>
      </div>
    </div>
  );
}
