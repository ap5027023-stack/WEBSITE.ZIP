export interface Product {
  id: string;
  title: string;
  author?: string;
  brand?: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: string;
  subcategory: string;
  image: string;
  images?: string[];
  badge?: string;
  description?: string;
  inStock: boolean;
  tags: string[];
  isbn?: string;
  pages?: number;
  language?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  image: string;
  color: string;
}

export const categories: Category[] = [
  { id: "novels", name: "Novels & Fiction", icon: "📖", count: 1240, image: "https://images.unsplash.com/photo-1739918075668-fc7844c6d921?w=400&h=300&fit=crop&auto=format", color: "from-blue-900 to-blue-700" },
  { id: "academic", name: "Academic Books", icon: "🎓", count: 860, image: "https://images.unsplash.com/photo-1767277680055-34f1eeec0c26?w=400&h=300&fit=crop&auto=format", color: "from-slate-800 to-slate-600" },
  { id: "competitive", name: "Competitive Exams", icon: "🏆", count: 540, image: "https://images.unsplash.com/photo-1777969586942-691b1f622181?w=400&h=300&fit=crop&auto=format", color: "from-amber-700 to-amber-500" },
  { id: "notebooks", name: "Notebooks & Journals", icon: "📓", count: 320, image: "https://images.unsplash.com/photo-1683920978925-34df45224ad6?w=400&h=300&fit=crop&auto=format", color: "from-rose-800 to-rose-600" },
  { id: "pens", name: "Premium Pens", icon: "✒️", count: 210, image: "https://images.unsplash.com/photo-1617177435596-1c9e30d6d608?w=400&h=300&fit=crop&auto=format", color: "from-emerald-800 to-emerald-600" },
  { id: "art", name: "Art Supplies", icon: "🎨", count: 480, image: "https://images.unsplash.com/photo-1512279093314-5926a353720c?w=400&h=300&fit=crop&auto=format", color: "from-violet-800 to-violet-600" },
];

export const products: Product[] = [
  {
    id: "1",
    title: "Atomic Habits",
    author: "James Clear",
    price: 349,
    originalPrice: 499,
    rating: 4.9,
    reviewCount: 4820,
    category: "novels",
    subcategory: "Self Help",
    image: "https://images.unsplash.com/photo-1739918075668-fc7844c6d921?w=400&h=550&fit=crop&auto=format",
    badge: "Bestseller",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones. The #1 New York Times bestseller that has sold over 10 million copies worldwide.",
    inStock: true,
    tags: ["self-help", "habits", "productivity"],
    pages: 320,
    language: "English",
  },
  {
    id: "2",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviewCount: 3210,
    category: "novels",
    subcategory: "Finance",
    image: "https://images.unsplash.com/photo-1739918069081-78dddf3240a6?w=400&h=550&fit=crop&auto=format",
    badge: "Trending",
    description: "Timeless lessons on wealth, greed, and happiness.",
    inStock: true,
    tags: ["finance", "psychology", "money"],
    pages: 256,
    language: "English",
  },
  {
    id: "3",
    title: "Deep Work",
    author: "Cal Newport",
    price: 379,
    originalPrice: 499,
    rating: 4.7,
    reviewCount: 2890,
    category: "novels",
    subcategory: "Productivity",
    image: "https://images.unsplash.com/photo-1758598738003-3c2ea5c8b166?w=400&h=550&fit=crop&auto=format",
    description: "Rules for Focused Success in a Distracted World.",
    inStock: true,
    tags: ["productivity", "focus", "work"],
    pages: 296,
    language: "English",
  },
  {
    id: "4",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 449,
    originalPrice: 599,
    rating: 4.9,
    reviewCount: 6540,
    category: "novels",
    subcategory: "History",
    image: "https://images.unsplash.com/photo-1767277680055-34f1eeec0c26?w=400&h=550&fit=crop&auto=format",
    badge: "Award Winner",
    description: "A Brief History of Humankind.",
    inStock: true,
    tags: ["history", "science", "philosophy"],
    pages: 443,
    language: "English",
  },
  {
    id: "5",
    title: "Leuchtturm1917 A5 Dotted Notebook",
    brand: "Leuchtturm1917",
    price: 1299,
    originalPrice: 1699,
    rating: 4.8,
    reviewCount: 1820,
    category: "notebooks",
    subcategory: "Notebooks",
    image: "https://images.unsplash.com/photo-1683920978925-34df45224ad6?w=400&h=550&fit=crop&auto=format",
    badge: "Premium",
    description: "The ultimate notebook for bullet journaling and daily planning.",
    inStock: true,
    tags: ["notebook", "dotted", "journal", "leuchtturm"],
  },
  {
    id: "6",
    title: "LAMY Safari Fountain Pen",
    brand: "LAMY",
    price: 2499,
    originalPrice: 2999,
    rating: 4.9,
    reviewCount: 924,
    category: "pens",
    subcategory: "Fountain Pens",
    image: "https://images.unsplash.com/photo-1617177435596-1c9e30d6d608?w=400&h=550&fit=crop&auto=format",
    badge: "Editor's Choice",
    description: "The iconic fountain pen with ergonomic grip and smooth writing experience.",
    inStock: true,
    tags: ["pen", "fountain", "lamy", "premium"],
  },
  {
    id: "7",
    title: "GATE 2025 Computer Science",
    author: "Made Easy Team",
    price: 699,
    originalPrice: 899,
    rating: 4.6,
    reviewCount: 3120,
    category: "competitive",
    subcategory: "GATE",
    image: "https://images.unsplash.com/photo-1777969586942-691b1f622181?w=400&h=550&fit=crop&auto=format",
    badge: "New Edition",
    description: "Comprehensive study material for GATE CS 2025.",
    inStock: true,
    tags: ["gate", "competitive", "cs", "engineering"],
    pages: 1200,
    language: "English",
  },
  {
    id: "8",
    title: "Faber-Castell Art Set 72 Colors",
    brand: "Faber-Castell",
    price: 1899,
    originalPrice: 2499,
    rating: 4.7,
    reviewCount: 654,
    category: "art",
    subcategory: "Color Pencils",
    image: "https://images.unsplash.com/photo-1512279093314-5926a353720c?w=400&h=550&fit=crop&auto=format",
    badge: "Top Rated",
    description: "Professional quality color pencils for artists and students.",
    inStock: true,
    tags: ["art", "color pencils", "faber-castell"],
  },
  {
    id: "9",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    price: 199,
    originalPrice: 299,
    rating: 4.6,
    reviewCount: 8901,
    category: "novels",
    subcategory: "Self Help",
    image: "https://images.unsplash.com/photo-1739918069081-78dddf3240a6?w=400&h=550&fit=crop&auto=format",
    description: "The classic guide to personal success and financial independence.",
    inStock: true,
    tags: ["self-help", "success", "money"],
    pages: 238,
    language: "English",
  },
  {
    id: "10",
    title: "Rhodia Webnotebook A5",
    brand: "Rhodia",
    price: 899,
    originalPrice: 1199,
    rating: 4.7,
    reviewCount: 432,
    category: "notebooks",
    subcategory: "Notebooks",
    image: "https://images.unsplash.com/photo-1513542992587-cd39ba97057c?w=400&h=550&fit=crop&auto=format",
    description: "Premium French-made notebook with ultra-smooth paper.",
    inStock: true,
    tags: ["notebook", "rhodia", "premium"],
  },
  {
    id: "11",
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 279,
    originalPrice: 399,
    rating: 4.8,
    reviewCount: 12400,
    category: "novels",
    subcategory: "Fiction",
    image: "https://images.unsplash.com/photo-1758598738003-3c2ea5c8b166?w=400&h=550&fit=crop&auto=format",
    badge: "Classic",
    description: "A magical story about following your dreams.",
    inStock: true,
    tags: ["fiction", "philosophy", "classic"],
    pages: 208,
    language: "English",
  },
  {
    id: "12",
    title: "Pilot G2 Premium Pen Set (10 Pack)",
    brand: "Pilot",
    price: 499,
    originalPrice: 699,
    rating: 4.8,
    reviewCount: 2310,
    category: "pens",
    subcategory: "Gel Pens",
    image: "https://images.unsplash.com/photo-1620298228682-e5eb972dfbe1?w=400&h=550&fit=crop&auto=format",
    description: "America's #1 selling pen with smooth gel ink.",
    inStock: true,
    tags: ["pen", "gel", "pilot", "set"],
  },
];

export const testimonials = [
  {
    id: "1",
    name: "Priya Sharma",
    role: "PhD Scholar, IIT Delhi",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
    text: "The quality of academic books here is unmatched. Fast delivery and the packaging is incredibly premium. My go-to store for all study materials.",
    rating: 5,
    product: "GATE 2025 Complete Set",
  },
  {
    id: "2",
    name: "Arjun Mehta",
    role: "Product Designer, Bangalore",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    text: "Finally a stationery store that understands premium quality. The LAMY pen I ordered arrived beautifully packaged. The whole experience felt luxurious.",
    rating: 5,
    product: "LAMY Safari Fountain Pen",
  },
  {
    id: "3",
    name: "Kavitha Nair",
    role: "English Teacher, Chennai",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
    text: "I order books every month for my students. The prices are the best I've found online and delivery is always on time. Highly recommend!",
    rating: 5,
    product: "Novel Collection Pack",
  },
  {
    id: "4",
    name: "Rahul Verma",
    role: "CA Student, Mumbai",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format",
    text: "Got all my CA exam books from here. Excellent condition, great price. The smart search helped me find exactly what I needed in seconds.",
    rating: 5,
    product: "CA Foundation Complete Set",
  },
];

export const authors = [
  { id: "1", name: "James Clear", books: 3, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format", genre: "Self Help" },
  { id: "2", name: "Yuval Noah Harari", books: 4, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&auto=format", genre: "History" },
  { id: "3", name: "Paulo Coelho", books: 12, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&auto=format", genre: "Fiction" },
  { id: "4", name: "Morgan Housel", books: 2, image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop&auto=format", genre: "Finance" },
];

export const flashSaleProducts = products.slice(0, 4).map(p => ({
  ...p,
  flashPrice: Math.round(p.price * 0.7),
  endsAt: new Date(Date.now() + 6 * 60 * 60 * 1000),
}));

export const bundles = [
  {
    id: "b1",
    title: "Student Starter Pack",
    description: "Everything a student needs to excel",
    items: ["3 Academic Books", "1 Premium Notebook", "Pen Set"],
    originalPrice: 2799,
    bundlePrice: 1999,
    image: "https://images.unsplash.com/photo-1767277680055-34f1eeec0c26?w=500&h=350&fit=crop&auto=format",
    savings: 800,
  },
  {
    id: "b2",
    title: "Writer's Essentials Bundle",
    description: "For authors, journalists & creative writers",
    items: ["LAMY Fountain Pen", "Leuchtturm Notebook", "2 Bestselling Books"],
    originalPrice: 4497,
    bundlePrice: 3299,
    image: "https://images.unsplash.com/photo-1513542992587-cd39ba97057c?w=500&h=350&fit=crop&auto=format",
    savings: 1198,
  },
];
