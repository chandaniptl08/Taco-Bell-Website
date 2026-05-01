/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Deal, Location } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 't1',
    name: 'Neon Supreme Taco',
    description: 'Crispy corn shell, seasoned beef, cosmic lime cream, lettuce, and extra cheese.',
    price: 3.49,
    category: 'Tacos',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    calories: 190
  },
  {
    id: 't2',
    name: 'Electric Street Taco',
    description: 'Soft flour tortilla, grilled chicken, neon salsa, onions, and cilantro.',
    price: 2.99,
    category: 'Tacos',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=800',
    calories: 170
  },
  {
    id: 'b1',
    name: 'Midnight Burrito',
    description: 'A massive burrito filled with beans, rice, beef, several cheeses, and our signature hot sauce.',
    price: 6.99,
    category: 'Burritos',
    image: 'https://images.unsplash.com/photo-1584034300355-66752f44af90?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    calories: 520
  },
  {
    id: 'b2',
    name: 'Crunchy Warp',
    description: 'Tostada shell inside a flour tortilla, with beef, sour cream, and spicy nacho cheese.',
    price: 5.49,
    category: 'Burritos',
    image: 'https://images.unsplash.com/photo-1626700051175-656a42ebd278?auto=format&fit=crop&q=80&w=800',
    isPopular: true,
    calories: 450
  },
  {
    id: 'c1',
    name: 'The Afterparty Combo',
    description: '2 Neon Supreme Tacos, 1 Midnight Burrito, and a Large Drink.',
    price: 12.99,
    category: 'Combos',
    image: 'https://images.unsplash.com/photo-1625938146369-adc83354481f?auto=format&fit=crop&q=80&w=800',
    calories: 1100
  },
  {
    id: 'd1',
    name: 'Baja Blast (Neon Edition)',
    description: 'The legendary tropical lime soda, served extra cold.',
    price: 2.49,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1543253687-c931c8e01820?auto=format&fit=crop&q=80&w=800',
    calories: 220
  },
  {
    id: 's1',
    name: 'Nacho Fries',
    description: 'Crispy fries with bold seasonings and a side of warm nacho cheese sauce.',
    price: 3.49,
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=800',
    calories: 320
  }
];

export const DEALS: Deal[] = [
  {
    id: 'deal1',
    title: 'Free Taco Today',
    description: 'Get a free Neon Supreme Taco with any purchase over $5.',
    code: 'FREETACO',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
    badge: 'NEW USER'
  },
  {
    id: 'deal2',
    title: 'Late Night Bundle',
    description: 'Any 2 Burritos for just $10 after 10 PM.',
    image: 'https://images.unsplash.com/photo-1512838243191-e81e8f66f1fd?auto=format&fit=crop&q=80&w=800',
    badge: 'LIMITED TIME'
  }
];

export const LOCATIONS: Location[] = [
  {
    id: 'l1',
    name: 'Downtown Neon',
    address: '123 Vaporwave Ave',
    city: 'Cyber City',
    distance: '0.8 miles',
    isOpen: true
  },
  {
    id: 'l2',
    name: 'Moonlight Heights',
    address: '456 Retro Rd',
    city: 'Synthville',
    distance: '2.4 miles',
    isOpen: true
  }
];
