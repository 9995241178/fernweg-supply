// In a real deployment this would come from a CMS or product API.
// Kept as a static module here so the catalog works with zero backend,
// while still being easy to swap for a fetch() call later (see
// src/data/README note at the bottom of this file).

export const CATEGORIES = ['All', 'Camp Kitchen', 'Shelter', 'Carry', 'Wear'];

export const PRODUCTS = [
  {
    id: 'p-101',
    name: 'Enamel Percolator',
    category: 'Camp Kitchen',
    price: 48,
    image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600&q=80',
    description:
      'A six-cup stovetop percolator in chipped-proof enamel, built for the kind of coffee that tastes better outside.',
    specs: { Material: 'Enameled steel', Capacity: '6 cups', Weight: '540 g' },
  },
  {
    id: 'p-102',
    name: 'Waxed Canvas Roll',
    category: 'Carry',
    price: 86,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    description:
      'A tool roll cut from waxed 12oz canvas, with eight fixed loops and a strap that has never once slipped loose.',
    specs: { Material: 'Waxed canvas', Loops: '8 fixed', Weight: '410 g' },
  },
  {
    id: 'p-103',
    name: 'Three-Season Tarp',
    category: 'Shelter',
    price: 165,
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=600&q=80',
    description:
      'Silicone-impregnated ripstop, six guy points, and a ridgeline long enough to actually keep the rain off your face.',
    specs: { Material: 'Silnylon 20D', Packed: '11 x 4 in', Weight: '310 g' },
  },
  {
    id: 'p-104',
    name: 'Fieldstone Flannel',
    category: 'Wear',
    price: 72,
    image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?w=600&q=80',
    description:
      'Brushed double-weave cotton in a quiet plaid, cut roomy enough to layer over a base without binding at the shoulder.',
    specs: { Material: 'Brushed cotton', Fit: 'Relaxed', Care: 'Machine wash cold' },
  },
  {
    id: 'p-105',
    name: 'Cast Skillet, 10in',
    category: 'Camp Kitchen',
    price: 54,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
    description:
      'Pre-seasoned and machined smooth on the cooking surface, with a helper handle for hauling it off the coals.',
    specs: { Material: 'Cast iron', Diameter: '10 in', Weight: '2.1 kg' },
  },
  {
    id: 'p-106',
    name: 'Trail Duffel 45L',
    category: 'Carry',
    price: 128,
    image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=600&q=80',
    description:
      'A 500D duffel with a stiffened base that stands up on its own, and lash points down both long sides.',
    specs: { Material: '500D Cordura', Volume: '45 L', Weight: '890 g' },
  },
  {
    id: 'p-107',
    name: 'Bivy Sack, Insulated',
    category: 'Shelter',
    price: 210,
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600&q=80',
    description:
      'A breathable shell over a light synthetic fill, for the nights you want a roof but not a whole tent.',
    specs: { Material: 'eVent shell', Fill: 'Synthetic 100g', Weight: '640 g' },
  },
  {
    id: 'p-108',
    name: 'Wool Watch Cap',
    category: 'Wear',
    price: 32,
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=600&q=80',
    description:
      'Merino-blend knit, unlined, cut close enough to wear under a hood without adding bulk.',
    specs: { Material: '80% merino', Fit: 'Unisex, one size', Care: 'Hand wash' },
  },
];

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}
