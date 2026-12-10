export type MenuCategoryId = 'coffee' | 'mains' | 'bakery';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  tastingNotes: string;
  tags: ('V' | 'GF')[];
  featured?: boolean;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  subtitle: string;
  items: MenuItem[];
}

export interface AmbienceCorner {
  id: string;
  title: string;
  subtitle: string;
  sensoryNote: string;
  detail: string;
  image: string;
  alt: string;
  spanClass: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  source: string;
  rating: string;
  quote: string;
  tag: string;
  dateNote: string;
}

export const NAV_LINKS = [
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'The Bookstore & Ambience', href: '#ambience' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Us', href: '#visit-us' },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'coffee',
    label: 'Specialty Coffee & Brews',
    subtitle: 'Chikmagalur single-estate beans roasted in small batches & brewed to order',
    items: [
      {
        id: 'filter-espresso-tonic',
        name: 'South Indian Filter Espresso Tonic',
        price: 295,
        tastingNotes: 'Double-shot Chikmagalur espresso, botanical tonic, charred orange peel',
        tags: ['V', 'GF'],
        featured: true,
      },
      {
        id: 'cortado',
        name: 'Classic Cortado',
        price: 240,
        tastingNotes: 'Equal parts velvety micro-foam and rich dark-roast espresso',
        tags: ['V', 'GF'],
      },
      {
        id: 'hand-poured-single-origin',
        name: 'Hand-Poured Single Origin (V60)',
        price: 310,
        tastingNotes: 'Ratnagiri Estate · Notes of toasted almond, cacao nibs & stone fruit',
        tags: ['V', 'GF'],
      },
      {
        id: 'spiced-jaggery-latte',
        name: 'Spiced Jaggery Latte',
        price: 280,
        tastingNotes: 'Organic sugarcane jaggery, crushed green cardamom, cinnamon dust',
        tags: ['V', 'GF'],
        featured: true,
      },
      {
        id: 'cold-brew-cascara',
        name: '18-Hour Cold Brew & Cascara',
        price: 270,
        tastingNotes: 'Slow-steeped over ice with a hint of hibiscus & dried coffee cherry',
        tags: ['V', 'GF'],
      },
      {
        id: 'kashmiri-kahwa-pot',
        name: 'Saffron & Almond Kahwa Pot',
        price: 260,
        tastingNotes: 'Fragrant green tea leaves steeped with cardamom, saffron & slivered almonds',
        tags: ['V', 'GF'],
      },
    ],
  },
  {
    id: 'mains',
    label: 'Gourmet Comfort Food & All-Day Mains',
    subtitle: 'Slow-fermented sourdough, seasonal Karnataka produce & comforting plates',
    items: [
      {
        id: 'sourdough-avocado-toast',
        name: 'Sourdough Avocado & Heirloom Tomato Toast',
        price: 480,
        tastingNotes: '48-hour country sourdough, whipped ricotta, dukkah spice & microgreens',
        tags: ['V'],
        featured: true,
      },
      {
        id: 'shakshuka-focaccia',
        name: 'Baked Shakshuka with House Focaccia',
        price: 540,
        tastingNotes: 'Smoky roasted bell pepper & tomato ragù, poached eggs, rosemary focaccia',
        tags: ['V'],
      },
      {
        id: 'pesto-burrata-croissant',
        name: 'Pesto & Burrata Croissant Sandwich',
        price: 590,
        tastingNotes: 'Flaky French-butter croissant, creamy burrata, basil pesto & confit tomatoes',
        tags: ['V'],
        featured: true,
      },
      {
        id: 'truffle-mushroom-melt',
        name: 'Truffle Wild Mushroom Melt',
        price: 520,
        tastingNotes: 'Sautéed shiitake & oyster mushrooms, aged cheddar, caramelized onion jam',
        tags: ['V'],
      },
      {
        id: 'herb-roast-chicken-bowl',
        name: 'Herb-Roasted Chicken & Quinoa Bowl',
        price: 620,
        tastingNotes: 'Charred sweet potato, pickled shallots, tahini-lemon drizzle, toasted pepitas',
        tags: ['GF'],
      },
      {
        id: 'ghee-roast-pull-apart',
        name: 'Coorg Spiced Paneer & Brioche Tartine',
        price: 495,
        tastingNotes: 'Slow-cooked black peppercorn & curry leaf glaze on toasted house brioche',
        tags: ['V'],
      },
    ],
  },
  {
    id: 'bakery',
    label: 'Artisanal Bakery & Desserts',
    subtitle: 'Fresh from our deck ovens every morning—best enjoyed warm with a good chapter',
    items: [
      {
        id: 'burnt-basque-cheesecake',
        name: 'Burnt Basque Cheesecake',
        price: 380,
        tastingNotes: 'Caramelized deeply on top, molten custard center, Madagascar vanilla bean',
        tags: ['V', 'GF'],
        featured: true,
      },
      {
        id: 'cardamom-brioche-knot',
        name: 'Cardamom & Brown Butter Brioche Knot',
        price: 220,
        tastingNotes: 'Hand-braided laminated dough, freshly ground green cardamom & pearl sugar',
        tags: ['V'],
      },
      {
        id: 'dark-chocolate-sea-salt-tart',
        name: '70% Dark Chocolate & Sea Salt Tart',
        price: 360,
        tastingNotes: 'Single-origin Idukki cacao ganache in crisp almond sablé with flaky sea salt',
        tags: ['V'],
        featured: true,
      },
      {
        id: 'warm-cinnamon-babka',
        name: 'Warm Cinnamon & Pecan Babka Slice',
        price: 260,
        tastingNotes: 'Swirled with dark muscovado sugar, roasted pecans & orange blossom glaze',
        tags: ['V'],
      },
      {
        id: 'almond-frangipane-croissant',
        name: 'Twice-Baked Almond Croissant',
        price: 290,
        tastingNotes: 'Soaked in rum-vanilla syrup, filled with almond cream & toasted flaked almonds',
        tags: ['V'],
      },
      {
        id: 'lemon-olive-oil-cake',
        name: 'Gondhoraj Lemon & Olive Oil Cake',
        price: 280,
        tastingNotes: 'Tender, fragrant crumb finished with thyme-infused citrus glaze',
        tags: ['V'],
      },
    ],
  },
];

export const AMBIENCE_CORNERS: AmbienceCorner[] = [
  {
    id: 'bookstore',
    title: 'The Independent Bookstore',
    subtitle: 'Curated Fiction, Art & Quiet Reading Tables',
    sensoryNote: 'The hush of turning pages, cedarwood shelves, and hand-picked literary gems.',
    detail:
      'Browse indie presses, translated Indian fiction, poetry, design monographs, and local Bengaluru authors—with sunlit reading nooks built for unhurried reading and conversation.',
    image:
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=85',
    alt: 'Warm sunlit independent bookstore shelves filled with curated books',
    spanClass: 'md:col-span-7 md:row-span-2 min-h-[380px] md:min-h-[520px]',
  },
  {
    id: 'courtyard',
    title: 'The Terracotta & Greenery Courtyard',
    subtitle: 'Dappled Sunlight & Lush Botanicals',
    sensoryNote: 'Warm terracotta brick meets trailing pothos, ferns, and morning birdsong.',
    detail:
      'Framed by arched brick openings and dense indoor-outdoor greenery, the courtyard stays breezy and calm even on busy Bengaluru afternoons.',
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=85',
    alt: 'Plant-filled sunlit terracotta cafe courtyard',
    spanClass: 'md:col-span-5 min-h-[250px]',
  },
  {
    id: 'bakehouse',
    title: 'The Artisanal Bakehouse & Coffee Bar',
    subtitle: 'Sourdough Loaves, Pastries & Pour-Overs',
    sensoryNote: 'Buttery laminated pastry crust, roasted Chikmagalur beans, and gentle steam.',
    detail:
      'Watch our bakers pull blistered sourdough loaves and cardamom knots from the oven while baristas dial in single-origin pours.',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85',
    alt: 'Artisanal freshly baked sourdough breads and pastries',
    spanClass: 'md:col-span-5 min-h-[250px]',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'raghavendra',
    author: 'Raghavendra Dhulkhed',
    source: 'Google Reviews',
    rating: '5.0 ★',
    quote:
      'We liked the greenery, service, quality of food and everything about the place.',
    tag: 'Greenery & Food',
    dateNote: 'Verified Local Guide',
  },
  {
    id: 'anshu',
    author: 'Anshu Singla',
    source: 'Justdial · JP Nagar',
    rating: '5.0 ★',
    quote:
      'The ambience is beautiful, the vibe is relaxing, and there’s ample parking.',
    tag: 'Ambience & Parking',
    dateNote: 'Verified Diner',
  },
  {
    id: 'meera',
    author: 'Meera Krishnan',
    source: 'Zomato · Bengaluru',
    rating: '4.8 ★',
    quote:
      'Spent two blissful hours tucked beside the bookshelves with a Spiced Jaggery Latte and warm Cinnamon Babka. Easily my favourite slow-weekend corner in South Bengaluru.',
    tag: 'Books & Coffee',
    dateNote: 'Bookstore Regular',
  },
];

export const IMAGES = {
  heroArch:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85',
  aboutCafe:
    'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=85',
  aboutBooks:
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=85',
};
