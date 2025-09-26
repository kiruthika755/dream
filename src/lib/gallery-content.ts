import { PlaceHolderImages } from './placeholder-images';

export type GalleryItem = {
  id: string;
  type: 'story' | 'drawing' | 'comic';
  title: string;
  description: string;
  imageUrl?: string;
  imageHint?: string;
};

const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

export const galleryContent: GalleryItem[] = [
  {
    id: '1',
    type: 'story',
    title: 'The Clockwork City',
    description: 'I dreamt of a city where every building was a giant, intricate clock. The sun and moon were gears in the sky, and people moved with rhythmic precision. It was beautiful but unnerving, a perfect world without a soul.',
  },
  {
    id: '2',
    type: 'drawing',
    title: 'Flying through Nebula',
    description: 'A vivid dream of soaring through space, not in a ship, but with my own arms, surrounded by vibrant, glowing clouds of stardust.',
    imageUrl: imageMap.get('gallery-drawing-1')?.imageUrl,
    imageHint: imageMap.get('gallery-drawing-1')?.imageHint,
  },
  {
    id: '3',
    type: 'comic',
    title: 'Mushroom Forest Adventure',
    description: 'A fun adventure with a talking squirrel in a forest where mushrooms were taller than skyscrapers and glowed in the dark.',
    imageUrl: imageMap.get('gallery-comic-1')?.imageUrl,
    imageHint: imageMap.get('gallery-comic-1')?.imageHint,
  },
  {
    id: '4',
    type: 'drawing',
    title: 'Melting Metropolis',
    description: 'I stood on a beach and watched as the city across the water slowly melted like wax into the ocean under a purple sky.',
    imageUrl: imageMap.get('gallery-drawing-2')?.imageUrl,
    imageHint: imageMap.get('gallery-drawing-2')?.imageHint,
  },
  {
    id: '5',
    type: 'story',
    title: 'The Library of Whispers',
    description: 'I found a library where none of the books had words. When you opened a page, you heard whispers telling you stories of long-forgotten worlds. I spent what felt like a lifetime listening.',
  },
  {
    id: '6',
    type: 'comic',
    title: 'Tea on the Moon',
    description: 'A delightful tea party with a badger, a fox, and a robot on the moon. The tea would float out of the cups if you weren\'t careful.',
    imageUrl: imageMap.get('gallery-comic-2')?.imageUrl,
    imageHint: imageMap.get('gallery-comic-2')?.imageHint,
  },
    {
    id: '7',
    type: 'drawing',
    title: 'Path of Starlight',
    description: 'A dream where I was walking on a path made of shimmering stars, leading to a gate made of pure moonlight.',
    imageUrl: imageMap.get('gallery-drawing-3')?.imageUrl,
    imageHint: imageMap.get('gallery-drawing-3')?.imageHint,
  },
    {
    id: '8',
    type: 'story',
    title: 'The Underwater Market',
    description: 'I dreamt I could breathe underwater and discovered a bustling marketplace in a coral reef. Fish were merchants, selling pearls and shimmering sea-glass.',
  },
    {
    id: '9',
    type: 'comic',
    title: 'The Great Snail Race',
    description: 'A hilarious dream about a high-stakes race between a snail with a jetpack and a futuristic rocket ship. The snail won.',
    imageUrl: imageMap.get('gallery-comic-3')?.imageUrl,
    imageHint: imageMap.get('gallery-comic-3')?.imageHint,
  },
];
