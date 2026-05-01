/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Tacos' | 'Burritos' | 'Combos' | 'Drinks' | 'Sides';
  image: string;
  isPopular?: boolean;
  calories?: number;
}

export interface Deal {
  id: string;
  title: string;
  description: string;
  code?: string;
  image: string;
  expiry?: string;
  badge?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  distance: string;
  isOpen: boolean;
}
