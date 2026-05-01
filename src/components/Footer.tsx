/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 text-xs font-black uppercase tracking-widest text-white/30">
          <div>
            <div className="flex items-center mb-8">
              <div className="text-2xl font-black italic tracking-tighter text-gradient-neon">NEONBITE</div>
            </div>
            <p className="text-white/20 text-[10px] leading-relaxed mb-8 normal-case font-medium">
              Revolutionizing late-night cravings since '24. Bold flavors, neon vibes, and the best crunch in the galaxy.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-neon-purple transition-colors text-white">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white mb-8">Menu</h3>
            <ul className="space-y-4 hover:[&_a]:text-white transition-colors">
              <li><a href="#">New Releases</a></li>
              <li><a href="#">Burritos</a></li>
              <li><a href="#">Tacos</a></li>
              <li><a href="#">Value Menu</a></li>
              <li><a href="#">Drinks & More</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-8">Company</h3>
            <ul className="space-y-4 hover:[&_a]:text-white transition-colors">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Franchising</a></li>
              <li><a href="#">Sustainability</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white mb-8">Newsletter</h3>
            <p className="text-white/20 text-[10px] mb-6 normal-case font-medium">Drop your email for secret drops and flash deals.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="EMAIL" 
                className="bg-white/5 border border-white/10 px-4 py-3 rounded-l-xl w-full focus:outline-none focus:border-neon-purple text-[10px]"
              />
              <button className="bg-neon-purple text-white px-4 py-3 rounded-r-xl font-bold">JOIN</button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-black uppercase tracking-[0.2em] text-white/20">
          <p>© 2026 NEONBITE FAST FOOD CORP. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 hover:[&_a]:text-white transition-colors">
            <a href="#">Privacy</a><a href="#">Terms</a><a href="#">Accessibility</a><a href="#">Nutrition</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
