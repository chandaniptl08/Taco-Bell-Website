/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingCart, Menu as MenuIcon, User, MapPin } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const navItems = [
    { name: 'Menu', id: 'menu' },
    { name: 'Deals', id: 'deals' },
    { name: 'Locations', id: 'locations' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="text-3xl font-black italic tracking-tighter text-gradient-neon mr-2">
              NEONBITE
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-100 ${
                  currentPage === item.id ? 'opacity-100' : 'opacity-50'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <div className="hidden lg:flex flex-col items-end mr-2">
              <span className="text-[10px] uppercase tracking-tighter text-neon-purple font-bold">Closest Spot</span>
              <span className="text-xs font-medium opacity-80">Cyber City (0.8 mi)</span>
            </div>
            <button className="text-zinc-500 hover:text-white transition-colors p-2 relative">
              <ShoppingCart size={20} />
              <span className="absolute top-0 right-0 bg-neon-pink text-white text-[9px] font-black px-1.5 py-0.5 rounded-full">0</span>
            </button>
            <button 
              className="bg-gradient-neon hover:scale-105 transition-transform text-white font-black text-xs py-3 px-8 rounded-full shadow-neon uppercase tracking-wider hidden sm:block"
              onClick={() => onNavigate('menu')}
            >
              Order Now
            </button>
            <button className="md:hidden text-white p-2">
              <MenuIcon size={28} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
