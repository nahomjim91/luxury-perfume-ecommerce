export interface ScentNote {
  id: string;
  name: string;
  category: 'top' | 'middle' | 'base';
}

export interface Perfume {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  scentFamily: string;
  category: 'mens' | 'womens' | 'unisex';
  size: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  isLimited?: boolean;
  launchYear?: number;
  scentNotes: {
    top: string[];
    middle: string[];
    base: string[];
  };
  longevity: 'Light' | 'Moderate' | 'Long-lasting' | 'Very Long-lasting';
  sillage: 'Intimate' | 'Moderate' | 'Strong' | 'Enormous';
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  founded: number;
  country: string;
}

export const brands: Brand[] = [
  {
    id: 'chanel',
    name: 'Chanel',
    logo: 'https://images.unsplash.com/photo-1594736797933-d0f5e0822096?w=100&h=100&fit=crop&crop=center',
    description: 'French luxury fashion and fragrance house founded in 1910.',
    founded: 1910,
    country: 'France'
  },
  {
    id: 'tom-ford',
    name: 'Tom Ford',
    logo: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=100&h=100&fit=crop&crop=center',
    description: 'American luxury fashion house known for sophisticated fragrances.',
    founded: 2005,
    country: 'USA'
  },
  {
    id: 'creed',
    name: 'Creed',
    logo: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=100&h=100&fit=crop&crop=center',
    description: 'British niche perfume house with royal heritage since 1760.',
    founded: 1760,
    country: 'UK'
  },
  {
    id: 'maison-margiela',
    name: 'Maison Margiela',
    logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&h=100&fit=crop&crop=center',
    description: 'Belgian luxury fashion house known for avant-garde fragrances.',
    founded: 1988,
    country: 'Belgium'
  }
];

export const perfumes: Perfume[] = [
  {
    id: 'chanel-5',
    name: 'No. 5',
    brand: 'Chanel',
    price: 150,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop&crop=center',
    description: 'The world\'s most iconic fragrance. A timeless floral aldehyde composition that epitomizes femininity and elegance.',
    scentFamily: 'Floral Aldehyde',
    category: 'womens',
    size: '100ml',
    inStock: true,
    rating: 4.8,
    reviewCount: 12847,
    launchYear: 1921,
    scentNotes: {
      top: ['Aldehydes', 'Ylang-Ylang', 'Neroli', 'Bergamot', 'Lemon'],
      middle: ['Iris', 'Jasmine', 'Rose', 'Orris Root', 'Lily-of-the-Valley'],
      base: ['Sandalwood', 'Cedar', 'Vanilla', 'Amber', 'Musk']
    },
    longevity: 'Long-lasting',
    sillage: 'Strong'
  },
  {
    id: 'tom-ford-oud-wood',
    name: 'Oud Wood',
    brand: 'Tom Ford',
    price: 240,
    image: 'https://images.unsplash.com/photo-1594736797933-d0f5e0822096?w=500&h=500&fit=crop&crop=center',
    description: 'A sophisticated blend of rare oud wood, sandalwood, and rose wood creating an addictive and refined composition.',
    scentFamily: 'Woody',
    category: 'unisex',
    size: '50ml',
    inStock: true,
    rating: 4.6,
    reviewCount: 8934,
    launchYear: 2007,
    scentNotes: {
      top: ['Brazilian Rosewood', 'Oud Wood'],
      middle: ['Sandalwood', 'Candlenut Oil'],
      base: ['Vanilla', 'Tonka Bean', 'Amber']
    },
    longevity: 'Very Long-lasting',
    sillage: 'Moderate'
  },
  {
    id: 'creed-aventus',
    name: 'Aventus',
    brand: 'Creed',
    price: 425,
    image: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=500&h=500&fit=crop&crop=center',
    description: 'A legendary fragrance inspired by Napoleon\'s life. Bold and confident with fruity and smoky accords.',
    scentFamily: 'Woody Fruity',
    category: 'mens',
    size: '120ml',
    inStock: true,
    rating: 4.9,
    reviewCount: 15629,
    launchYear: 2010,
    scentNotes: {
      top: ['Pineapple', 'Bergamot', 'Black Currant', 'Apple'],
      middle: ['Birch', 'Patchouli', 'Moroccan Jasmine', 'Rose'],
      base: ['Musk', 'Oak Moss', 'Ambergris', 'Vanilla']
    },
    longevity: 'Very Long-lasting',
    sillage: 'Enormous'
  },
  {
    id: 'maison-margiela-replica-jazz-club',
    name: 'REPLICA Jazz Club',
    brand: 'Maison Margiela',
    price: 128,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop&crop=center',
    description: 'Captures the atmosphere of a Brooklyn jazz club with warm tobacco, rum, and vanilla notes.',
    scentFamily: 'Oriental Spicy',
    category: 'unisex',
    size: '100ml',
    inStock: true,
    rating: 4.5,
    reviewCount: 6721,
    launchYear: 2013,
    scentNotes: {
      top: ['Pink Pepper', 'Primofiore Lemon', 'Neroli Oil'],
      middle: ['Rum Absolute', 'Clary Sage', 'Java Vetiver Oil'],
      base: ['Tobacco Leaf', 'Vanilla Bean', 'Styrax Balm']
    },
    longevity: 'Long-lasting',
    sillage: 'Moderate'
  },
  {
    id: 'chanel-bleu',
    name: 'Bleu de Chanel',
    brand: 'Chanel',
    price: 162,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop&crop=center',
    description: 'A sophisticated aromatic-woody fragrance that embodies freedom and determination.',
    scentFamily: 'Aromatic Woody',
    category: 'mens',
    size: '100ml',
    inStock: true,
    rating: 4.7,
    reviewCount: 19847,
    launchYear: 2010,
    scentNotes: {
      top: ['Grapefruit', 'Lemon', 'Mint', 'Pink Pepper'],
      middle: ['Ginger', 'Nutmeg', 'Jasmine', 'Melon'],
      base: ['Incense', 'Amber', 'Cedar', 'Sandalwood']
    },
    longevity: 'Long-lasting',
    sillage: 'Strong'
  },
  {
    id: 'tom-ford-lost-cherry',
    name: 'Lost Cherry',
    brand: 'Tom Ford',
    price: 180,
    originalPrice: 220,
    image: 'https://images.unsplash.com/photo-1594736797933-d0f5e0822096?w=500&h=500&fit=crop&crop=center',
    description: 'A sophisticated gourmand fragrance with black cherry, almond, and turkish rose.',
    scentFamily: 'Fruity Gourmand',
    category: 'unisex',
    size: '30ml',
    inStock: true,
    rating: 4.4,
    reviewCount: 5234,
    launchYear: 2018,
    isLimited: true,
    scentNotes: {
      top: ['Black Cherry', 'Cherry Liqueur', 'Bitter Almond'],
      middle: ['Turkish Rose', 'Jasmine Sambac', 'Plum'],
      base: ['Peru Balsam', 'Tonka Bean', 'Sandalwood', 'Vetiver']
    },
    longevity: 'Very Long-lasting',
    sillage: 'Strong'
  },
  {
    id: 'creed-silver-mountain-water',
    name: 'Silver Mountain Water',
    brand: 'Creed',
    price: 385,
    image: 'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=500&h=500&fit=crop&crop=center',
    description: 'A fresh aquatic fragrance inspired by the Swiss Alps with metallic and citrusy notes.',
    scentFamily: 'Aquatic Fresh',
    category: 'unisex',
    size: '120ml',
    inStock: false,
    rating: 4.3,
    reviewCount: 7892,
    launchYear: 1995,
    scentNotes: {
      top: ['Aldehydes', 'Bergamot', 'Mandarin Orange', 'Neroli'],
      middle: ['Green Tea', 'Black Currant', 'Sandalwood'],
      base: ['Musk', 'Petitgrain', 'Galbanum']
    },
    longevity: 'Moderate',
    sillage: 'Moderate'
  },
  {
    id: 'maison-margiela-replica-by-the-fireplace',
    name: 'REPLICA By the Fireplace',
    brand: 'Maison Margiela',
    price: 128,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop&crop=center',
    description: 'Evokes cozy winter evenings with smoky wood, chestnut, and warm spices.',
    scentFamily: 'Woody Spicy',
    category: 'unisex',
    size: '100ml',
    inStock: true,
    rating: 4.6,
    reviewCount: 4567,
    launchYear: 2015,
    scentNotes: {
      top: ['Orange Blossom', 'Clove', 'Pink Pepper'],
      middle: ['Chestnut', 'Guaiac Wood', 'Juniper Berries'],
      base: ['Cashmeran', 'Vanilla', 'Peru Balsam']
    },
    longevity: 'Long-lasting',
    sillage: 'Strong'
  },
  {
    id: 'chanel-coco-mademoiselle',
    name: 'Coco Mademoiselle',
    brand: 'Chanel',
    price: 165,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&h=500&fit=crop&crop=center',
    description: 'A modern interpretation of Chanel\'s spirit with fresh oriental notes and rebellious charm.',
    scentFamily: 'Fresh Oriental',
    category: 'womens',
    size: '100ml',
    inStock: true,
    rating: 4.8,
    reviewCount: 23456,
    launchYear: 2001,
    scentNotes: {
      top: ['Orange', 'Mandarin Orange', 'Orange Blossom', 'Bergamot'],
      middle: ['Mimosa', 'Turkish Rose', 'Jasmine', 'Ylang-Ylang'],
      base: ['Patchouli', 'White Musk', 'Vanilla', 'Vetiver']
    },
    longevity: 'Very Long-lasting',
    sillage: 'Strong'
  },
  {
    id: 'tom-ford-tobacco-vanille',
    name: 'Tobacco Vanille',
    brand: 'Tom Ford',
    price: 240,
    image: 'https://images.unsplash.com/photo-1594736797933-d0f5e0822096?w=500&h=500&fit=crop&crop=center',
    description: 'An opulent blend of tobacco leaf and vanilla create a luxurious and addictive scent.',
    scentFamily: 'Oriental Spicy',
    category: 'unisex',
    size: '50ml',
    inStock: true,
    rating: 4.5,
    reviewCount: 9876,
    launchYear: 2007,
    scentNotes: {
      top: ['Tobacco Leaf', 'Spicy Notes'],
      middle: ['Tonka Bean', 'Tobacco Blossom', 'Vanilla'],
      base: ['Dried Fruits', 'Woody Notes', 'Cocoa']
    },
    longevity: 'Very Long-lasting',
    sillage: 'Enormous'
  }
];

export const scentFamilies = [
  'Floral',
  'Fresh',
  'Oriental',
  'Woody',
  'Citrus',
  'Fruity',
  'Gourmand',
  'Aquatic',
  'Spicy',
  'Aldehyde'
];

export const categories = [
  { id: 'all', name: 'All Fragrances', count: perfumes.length },
  { id: 'mens', name: 'Men\'s Fragrances', count: perfumes.filter(p => p.category === 'mens').length },
  { id: 'womens', name: 'Women\'s Fragrances', count: perfumes.filter(p => p.category === 'womens').length },
  { id: 'unisex', name: 'Unisex Fragrances', count: perfumes.filter(p => p.category === 'unisex').length },
  { id: 'limited', name: 'Limited Edition', count: perfumes.filter(p => p.isLimited).length }
];