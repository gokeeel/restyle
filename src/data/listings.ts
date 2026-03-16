export interface Listing {
  id: string;
  title: string;
  brand: string;
  category: string;
  size: string;
  condition: string;
  price: number;
  description: string;
  images: { Front?: string; Back?: string; Side?: string; Label?: string };
  sellerName: string;
  sellerEmail: string;
  sellerPhone?: string;
  sellerRating: number;
  sellerLocation: string;
  status: 'available' | 'sold';
  createdAt: string;
  color?: string;
  source?: 'seller' | 'clearout';
  gender?: 'women' | 'men' | 'unisex';
}

export const SAMPLE_LISTINGS: Listing[] = [
  {
    id: 'sample-1',
    title: 'Zara Denim Jacket',
    brand: 'Zara',
    category: 'Jackets',
    size: 'M',
    condition: 'Like New',
    price: 1000,
    description: 'Beautiful denim jacket, barely worn. No signs of damage. Perfect for layering in autumn.',
    images: {
      Front: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Priya S.',
    sellerEmail: 'priya@example.com',
    sellerRating: 4.8,
    sellerLocation: 'Mumbai',
    status: 'available',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    color: 'Blue',
    source: 'seller',
    gender: 'women',
  },
  {
    id: 'sample-2',
    title: 'H&M Floral Midi Dress',
    brand: 'H&M',
    category: 'Dresses',
    size: 'S',
    condition: 'Good',
    price: 650,
    description: 'Floral print midi dress in great condition. Light, flowy fabric. Perfect for summer.',
    images: {
      Front: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Meera R.',
    sellerEmail: 'meera@example.com',
    sellerRating: 4.5,
    sellerLocation: 'Delhi',
    status: 'available',
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    color: 'Pink',
    source: 'clearout',
    gender: 'women',
  },
  {
    id: 'sample-3',
    title: 'Levi\'s High-Rise Skinny Jeans',
    brand: 'Levi\'s',
    category: 'Pants',
    size: 'L',
    condition: 'Brand New',
    price: 1800,
    description: 'Brand new Levi\'s jeans, still has tags on. Size L, slim fit. Never been worn.',
    images: {
      Front: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Anjali K.',
    sellerEmail: 'anjali@example.com',
    sellerRating: 5.0,
    sellerLocation: 'Bangalore',
    status: 'available',
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    color: 'Blue',
    source: 'seller',
    gender: 'unisex',
  },
  {
    id: 'sample-4',
    title: 'Cotton Basic Tee – White',
    brand: 'Uniqlo',
    category: 'Tops',
    size: 'XS',
    condition: 'Like New',
    price: 299,
    description: 'Clean white basic tee from Uniqlo. Soft 100% cotton. Worn twice.',
    images: {
      Front: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1622445275576-721325763afe?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Tara M.',
    sellerEmail: 'tara@example.com',
    sellerRating: 4.3,
    sellerLocation: 'Chennai',
    status: 'available',
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    color: 'White',
    source: 'clearout',
    gender: 'unisex',
  },
  {
    id: 'sample-5',
    title: 'Mango Mini Skirt',
    brand: 'Mango',
    category: 'Skirts',
    size: 'M',
    condition: 'Good',
    price: 450,
    description: 'Trendy mini skirt from Mango. Slightly stretchy fabric, very comfortable. Good condition.',
    images: {
      Front: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1583496661160-fb5218afa45f?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1569839333583-7375336cde6b?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Divya P.',
    sellerEmail: 'divya@example.com',
    sellerRating: 4.6,
    sellerLocation: 'Hyderabad',
    status: 'available',
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    color: 'Black',
    source: 'seller',
    gender: 'women',
  },
  {
    id: 'sample-6',
    title: 'Silk Scarf – Designer Print',
    brand: 'Accessorize',
    category: 'Accessories',
    size: 'One Size',
    condition: 'Like New',
    price: 350,
    description: 'Beautiful silk-feel scarf with a unique printed pattern. Perfect accessory for any outfit.',
    images: {
      Front: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Riya S.',
    sellerEmail: 'riya@example.com',
    sellerRating: 4.9,
    sellerLocation: 'Pune',
    status: 'available',
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    color: 'Multicolor',
    source: 'clearout',
    gender: 'women',
  },
  {
    id: 'sample-7',
    title: 'Oversized Blazer – Camel',
    brand: 'Topshop',
    category: 'Jackets',
    size: 'L',
    condition: 'Good',
    price: 1200,
    description: 'Classic camel oversized blazer. Great for office or casual looks. No damage.',
    images: {
      Front: 'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1512923927402-a9867720c4d3?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Neha V.',
    sellerEmail: 'neha@example.com',
    sellerRating: 4.7,
    sellerLocation: 'Kolkata',
    status: 'available',
    createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
    color: 'Beige',
    source: 'seller',
    gender: 'women',
  },
  {
    id: 'sample-8',
    title: 'Striped Co-ord Set',
    brand: 'Marks & Spencer',
    category: 'Tops',
    size: 'XL',
    condition: 'Fair',
    price: 500,
    description: 'Navy and white striped co-ord set. Top + trousers included. Slight fading on top.',
    images: {
      Front: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Simran L.',
    sellerEmail: 'simran@example.com',
    sellerRating: 4.2,
    sellerLocation: 'Jaipur',
    status: 'available',
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    color: 'Navy',
    source: 'clearout',
    gender: 'women',
  },
  // Men's listings
  {
    id: 'sample-9',
    title: 'Slim Fit Chinos – Khaki',
    brand: 'H&M',
    category: 'Pants',
    size: 'M',
    condition: 'Like New',
    price: 799,
    description: 'Smart khaki chinos in slim fit. Perfect for casual and semi-formal occasions.',
    images: {
      Front: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1592878849122-facb97ed2bfa?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1604176424472-17cd740f0b5e?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Rahul M.',
    sellerEmail: 'rahul@example.com',
    sellerRating: 4.4,
    sellerLocation: 'Pune',
    status: 'available',
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    color: 'Beige',
    source: 'seller',
    gender: 'men',
  },
  {
    id: 'sample-10',
    title: 'Classic Polo Shirt – Navy',
    brand: 'Tommy Hilfiger',
    category: 'Tops',
    size: 'L',
    condition: 'Good',
    price: 950,
    description: 'Tommy Hilfiger navy polo shirt. Worn a few times, in great shape. No stains.',
    images: {
      Front: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1622445272461-c6580cab8755?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Arjun K.',
    sellerEmail: 'arjun@example.com',
    sellerRating: 4.6,
    sellerLocation: 'Mumbai',
    status: 'available',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    color: 'Navy',
    source: 'seller',
    gender: 'men',
  },
  {
    id: 'sample-11',
    title: 'Leather Biker Jacket',
    brand: 'Zara',
    category: 'Jackets',
    size: 'M',
    condition: 'Good',
    price: 2200,
    description: 'Real leather biker jacket from Zara. Edgy and stylish, perfect for cooler weather.',
    images: {
      Front: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Dev S.',
    sellerEmail: 'dev@example.com',
    sellerRating: 4.8,
    sellerLocation: 'Bangalore',
    status: 'available',
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    color: 'Black',
    source: 'seller',
    gender: 'men',
  },
  {
    id: 'sample-12',
    title: 'Printed Graphic Tee',
    brand: 'Superdry',
    category: 'Tops',
    size: 'S',
    condition: 'Brand New',
    price: 599,
    description: 'Brand new Superdry graphic tee, tags intact. Cool print, never worn.',
    images: {
      Front: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1622445275576-721325763afe?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Karan P.',
    sellerEmail: 'karan@example.com',
    sellerRating: 4.5,
    sellerLocation: 'Delhi',
    status: 'available',
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    color: 'White',
    source: 'clearout',
    gender: 'men',
  },
  // More women's listings
  {
    id: 'sample-13',
    title: 'Flared Midi Skirt – Floral',
    brand: 'Anthropologie',
    category: 'Skirts',
    size: 'S',
    condition: 'Like New',
    price: 1100,
    description: 'Gorgeous flared midi skirt with a floral pattern. Elegant and feminine.',
    images: {
      Front: 'https://images.unsplash.com/photo-1583496661160-fb5218afa45f?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1569839333583-7375336cde6b?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Aisha R.',
    sellerEmail: 'aisha@example.com',
    sellerRating: 4.9,
    sellerLocation: 'Chennai',
    status: 'available',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    color: 'Multicolor',
    source: 'seller',
    gender: 'women',
  },
  {
    id: 'sample-14',
    title: 'Satin Slip Dress – Black',
    brand: 'ASOS',
    category: 'Dresses',
    size: 'M',
    condition: 'Good',
    price: 850,
    description: 'Sleek black satin slip dress. Perfect for evenings out. Worn twice, no damage.',
    images: {
      Front: 'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4e91?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Nisha T.',
    sellerEmail: 'nisha@example.com',
    sellerRating: 4.7,
    sellerLocation: 'Hyderabad',
    status: 'available',
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    color: 'Black',
    source: 'clearout',
    gender: 'women',
  },
  {
    id: 'sample-15',
    title: 'Puff Sleeve Linen Top',
    brand: 'Mango',
    category: 'Tops',
    size: 'L',
    condition: 'Like New',
    price: 549,
    description: 'Trendy puff sleeve linen top. Airy and lightweight, perfect for warm days.',
    images: {
      Front: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1544441893-675973e31985?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Pooja M.',
    sellerEmail: 'pooja@example.com',
    sellerRating: 4.4,
    sellerLocation: 'Kolkata',
    status: 'available',
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    color: 'White',
    source: 'seller',
    gender: 'women',
  },
  {
    id: 'sample-16',
    title: 'Men\'s Formal Trousers – Charcoal',
    brand: 'Raymond',
    category: 'Pants',
    size: 'L',
    condition: 'Good',
    price: 1200,
    description: 'Charcoal grey formal trousers from Raymond. Worn a few times, great condition.',
    images: {
      Front: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=600&q=80',
      Back: 'https://images.unsplash.com/photo-1604176424472-17cd740f0b5e?w=600&q=80',
      Side: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80',
      Label: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    },
    sellerName: 'Vikram S.',
    sellerEmail: 'vikram@example.com',
    sellerRating: 4.3,
    sellerLocation: 'Ahmedabad',
    status: 'available',
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    color: 'Black',
    source: 'seller',
    gender: 'men',
  },
];

export const getListings = (): Listing[] => {
  try {
    const stored = localStorage.getItem('restyle_listings');
    const userListings: Listing[] = stored ? JSON.parse(stored) : [];
    return [...userListings, ...SAMPLE_LISTINGS];
  } catch {
    return SAMPLE_LISTINGS;
  }
};

export const getUserListings = (): Listing[] => {
  try {
    const stored = localStorage.getItem('restyle_listings');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const saveListing = (listing: Listing): void => {
  const existing = getUserListings();
  existing.unshift(listing);
  localStorage.setItem('restyle_listings', JSON.stringify(existing));
};

export const deleteListing = (id: string): void => {
  const existing = getUserListings();
  const updated = existing.filter(l => l.id !== id);
  localStorage.setItem('restyle_listings', JSON.stringify(updated));
};

export const updateListing = (id: string, updates: Partial<Listing>): void => {
  const existing = getUserListings();
  const updated = existing.map(l => l.id === id ? { ...l, ...updates } : l);
  localStorage.setItem('restyle_listings', JSON.stringify(updated));
};

export const getListingById = (id: string): Listing | undefined => {
  return getListings().find(l => l.id === id);
};
