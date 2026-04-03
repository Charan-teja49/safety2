export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  images: string[];
  artisanId: string;
  artisanName: string;
  category: string;
  region: string;
  material: string;
  culturalBackground: string;
  rating: number;
  reviews: Review[];
  stock: number;
  description: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  customerId: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  deliveryAddress: string;
  estimatedDelivery: string;
}

export const categories = [
  'Old / Traditional',
  'Latest / Modern',
  'Regional Crafts',
  'Handmade Jewelry',
  'Pottery',
  'Paintings',
  'Textiles',
  'Wooden Crafts',
  'Eco-friendly Crafts',
];

export const regions = [
  'North India',
  'South India',
  'East India',
  'West India',
  'Central India',
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Traditional Madhubani Painting',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1582201957964-83d6f8735c3c?w=500',
    images: [
      'https://images.unsplash.com/photo-1582201957964-83d6f8735c3c?w=500',
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500',
    ],
    artisanId: '3',
    artisanName: 'Sita Devi',
    category: 'Paintings',
    region: 'North India',
    material: 'Natural Colors on Paper',
    culturalBackground: 'Madhubani art originated in the Mithila region of Bihar. It depicts religious themes and nature, traditionally created by women during festivals and celebrations.',
    rating: 4.8,
    reviews: [
      {
        id: 'r1',
        userId: '1',
        userName: 'Priya Sharma',
        rating: 5,
        comment: 'Beautiful traditional artwork! The colors are vibrant.',
        date: '2026-02-15',
      },
    ],
    stock: 5,
    description: 'Authentic Madhubani painting featuring traditional motifs and natural colors.',
    featured: true,
  },
  {
    id: '2',
    name: 'Handcrafted Terracotta Pottery',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500',
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500',
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=500',
    ],
    artisanId: '4',
    artisanName: 'Ravi Kumar',
    category: 'Pottery',
    region: 'South India',
    material: 'Terracotta Clay',
    culturalBackground: 'Terracotta pottery has been an integral part of Indian culture for thousands of years. Each piece is hand-molded and kiln-fired using traditional methods.',
    rating: 4.5,
    reviews: [],
    stock: 12,
    description: 'Handmade terracotta pot with traditional designs.',
    featured: true,
  },
  {
    id: '3',
    name: 'Silver Filigree Earrings',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500',
    ],
    artisanId: '5',
    artisanName: 'Lakshmi Patel',
    category: 'Handmade Jewelry',
    region: 'East India',
    material: 'Sterling Silver',
    culturalBackground: 'Silver filigree work from Odisha is known for its intricate designs. Artisans create delicate patterns by twisting thin silver wires.',
    rating: 4.9,
    reviews: [
      {
        id: 'r2',
        userId: '2',
        userName: 'Anjali Reddy',
        rating: 5,
        comment: 'Exquisite craftsmanship! Worth every penny.',
        date: '2026-02-10',
      },
    ],
    stock: 8,
    description: 'Delicate silver filigree earrings with traditional Odishan patterns.',
  },
  {
    id: '4',
    name: 'Handwoven Pashmina Shawl',
    price: 8500,
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500',
    images: [
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500',
    ],
    artisanId: '6',
    artisanName: 'Abdul Rahman',
    category: 'Textiles',
    region: 'North India',
    material: 'Pashmina Wool',
    culturalBackground: 'Pashmina weaving in Kashmir is a centuries-old tradition. The soft wool comes from Himalayan goats and is hand-spun and woven into luxurious fabric.',
    rating: 5.0,
    reviews: [],
    stock: 3,
    description: 'Pure handwoven Pashmina shawl from Kashmir.',
    featured: true,
  },
  {
    id: '5',
    name: 'Wooden Carved Elephant',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1557180295-76eee20ae8aa?w=500',
    images: [
      'https://images.unsplash.com/photo-1557180295-76eee20ae8aa?w=500',
    ],
    artisanId: '7',
    artisanName: 'Gopal Rao',
    category: 'Wooden Crafts',
    region: 'South India',
    material: 'Sandalwood',
    culturalBackground: 'Wood carving in Karnataka has been practiced for generations. Artisans use local woods to create intricate sculptures of deities and animals.',
    rating: 4.7,
    reviews: [],
    stock: 10,
    description: 'Hand-carved sandalwood elephant with intricate details.',
  },
  {
    id: '6',
    name: 'Eco-Friendly Jute Bag',
    price: 450,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500',
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500',
    ],
    artisanId: '8',
    artisanName: 'Meena Das',
    category: 'Eco-friendly Crafts',
    region: 'East India',
    material: 'Natural Jute',
    culturalBackground: 'Jute crafts from West Bengal promote sustainable living. Artisans weave natural jute fibers into practical and eco-friendly products.',
    rating: 4.3,
    reviews: [],
    stock: 50,
    description: 'Sustainable jute shopping bag with traditional prints.',
  },
  {
    id: '7',
    name: 'Blue Pottery Vase',
    price: 2200,
    image: 'https://images.unsplash.com/photo-1493106819501-66d381c466f1?w=500',
    images: [
      'https://images.unsplash.com/photo-1493106819501-66d381c466f1?w=500',
    ],
    artisanId: '4',
    artisanName: 'Ravi Kumar',
    category: 'Pottery',
    region: 'North India',
    material: 'Ceramic with Blue Glaze',
    culturalBackground: 'Blue pottery from Jaipur is a unique craft using Egyptian blue dye. It dates back to the 14th century and is known for its turquoise blue color.',
    rating: 4.6,
    reviews: [],
    stock: 6,
    description: 'Traditional Jaipur blue pottery vase with floral motifs.',
  },
  {
    id: '8',
    name: 'Brass Diya Set',
    price: 950,
    image: 'https://images.unsplash.com/photo-1606744888344-493238951221?w=500',
    images: [
      'https://images.unsplash.com/photo-1606744888344-493238951221?w=500',
    ],
    artisanId: '9',
    artisanName: 'Suresh Agarwal',
    category: 'Old / Traditional',
    region: 'Central India',
    material: 'Brass',
    culturalBackground: 'Brass work is an ancient Indian craft. These traditional oil lamps (diyas) are used in religious ceremonies and festivals.',
    rating: 4.4,
    reviews: [],
    stock: 25,
    description: 'Set of 5 handcrafted brass diyas for festivals.',
    featured: true,
  },
];

export const mockOrders: Order[] = [
  {
    id: 'ORD001',
    customerId: '1',
    items: [
      {
        productId: '1',
        productName: 'Traditional Madhubani Painting',
        quantity: 1,
        price: 2500,
      },
    ],
    total: 2550,
    status: 'delivered',
    date: '2026-02-01',
    deliveryAddress: '123 Main St, New Delhi, India',
    estimatedDelivery: '2026-02-05',
  },
  {
    id: 'ORD002',
    customerId: '1',
    items: [
      {
        productId: '3',
        productName: 'Silver Filigree Earrings',
        quantity: 1,
        price: 3500,
      },
      {
        productId: '6',
        productName: 'Eco-Friendly Jute Bag',
        quantity: 2,
        price: 450,
      },
    ],
    total: 4450,
    status: 'processing',
    date: '2026-02-20',
    deliveryAddress: '123 Main St, New Delhi, India',
    estimatedDelivery: '2026-02-27',
  },
];
