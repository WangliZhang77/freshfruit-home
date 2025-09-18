// src/data/products.ts
export interface Product {
  id: number;
  name: string;
  price: number;          // NZD
  image: string;          // relative path under /assets/products
  category: string;
  description: string;    // short intro shown on Product Detail page
}

import apple        from '../assets/products/apple.jpg';
import banana       from '../assets/products/banana.jpg';
import kiwifruit    from '../assets/products/kiwifruit.jpg';
import passionfruit from '../assets/products/passionfruit.jpg';
import cantaloupe   from '../assets/products/cantaloupe.jpg';
import watermelon   from '../assets/products/watermelon.jpg';
import lemon        from '../assets/products/lemon.jpg';
import pear         from '../assets/products/pear.jpg';
import pineapple    from '../assets/products/pineapple.jpg';
import mango        from '../assets/products/mango.jpg';
import grape        from '../assets/products/grape.jpg';
import strawberry   from '../assets/products/strawberry.jpg';

export const products: Product[] = [
  {
    id: 1,
    name: 'Apple (1 kg)',
    price: 4.8,
    image: apple,
    category: 'Apples',
    description: 'Crisp, sweet New Zealand apples perfect for everyday snacking.',
  },
  {
    id: 2,
    name: 'Banana (1 kg)',
    price: 3.5,
    image: banana,
    category: 'Bananas',
    description: 'Naturally ripened Cavendish bananas—high in potassium and energy.',
  },
  {
    id: 3,
    name: 'Kiwifruit (1 kg)',
    price: 5.2,
    image: kiwifruit,
    category: 'Kiwifruit',
    description: 'Iconic Zespri kiwifruit with vibrant green flesh and tangy-sweet flavour.',
  },
  {
    id: 4,
    name: 'Passionfruit (500 g)',
    price: 6.9,
    image: passionfruit,
    category: 'Passionfruit',
    description: 'Fragrant passionfruit bursting with tropical aroma—great for desserts.',
  },
  {
    id: 5,
    name: 'Cantaloupe (1 kg)',
    price: 4.2,
    image: cantaloupe,
    category: 'Cantaloupes',
    description: 'Juicy orange-fleshed melon that is sweet, refreshing, and perfect for salads.',
  },
  {
    id: 6,
    name: 'Watermelon (1 kg)',
    price: 3.8,
    image: watermelon,
    category: 'Watermelons',
    description: 'Crisp and hydrating red watermelon—summer’s favourite thirst-quencher.',
  },
  {
    id: 7,
    name: 'Lemon (500 g)',
    price: 2.5,
    image: lemon,
    category: 'Lemons',
    description: 'Bright, zesty lemons ideal for drinks, marinades and baking.',
  },
  {
    id: 8,
    name: 'Pear (1 kg)',
    price: 4.6,
    image: pear,
    category: 'Pears',
    description: 'Sweet, aromatic pears with a delicate buttery texture.',
  },
  {
    id: 9,
    name: 'Pineapple (1 pc)',
    price: 3.9,
    image: pineapple,
    category: 'Pineapples',
    description: 'Tropical pineapple with sweet-tart flavour—great fresh or grilled.',
  },
  {
    id: 10,
    name: 'Mango (500 g)',
    price: 5.4,
    image: mango,
    category: 'Mangoes',
    description: 'Ripe mangoes with creamy texture and rich, floral aroma.',
  },
  {
    id: 11,
    name: 'Grape (500 g)',
    price: 4.9,
    image: grape,
    category: 'Grapes',
    description: 'Seedless table grapes—crunchy, juicy and naturally sweet.',
  },
  {
    id: 12,
    name: 'Strawberry (250 g)',
    price: 5.8,
    image: strawberry,
    category: 'Strawberries',
    description: 'Fresh strawberries that are fragrant, juicy and vibrant in colour.',
  },
];
