import type { MenuItem, Testimonial, GalleryImage, Chef, StatItem } from '@/types';

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 's1', name: 'Mutton Seekh Kebab', category: 'starters', dietType: 'non-veg',
    price: 320, isPopular: true, isSpicy: true, available: true,
    description: 'Minced mutton mixed with aromatic spices, skewered and grilled in tandoor to golden perfection.',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80',
    tags: ['Tandoor', 'Grilled'],
  },
  {
    id: 's2', name: 'Paneer Tikka', category: 'starters', dietType: 'veg',
    price: 260, isPopular: true, available: true,
    description: 'Cottage cheese cubes marinated in yogurt and spices, chargrilled with peppers and onions.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80',
    tags: ['Tandoor', 'Vegetarian'],
  },
  {
    id: 's3', name: 'Chicken 65', category: 'starters', dietType: 'non-veg',
    price: 280, isPopular: true, isSpicy: true, available: true,
    description: 'Crispy deep-fried chicken with curry leaves, red chilies, and signature spice blend.',
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=600&q=80',
    tags: ['Deep Fried', 'Spicy'],
  },
  {
    id: 's4', name: 'Prawn Cocktail', category: 'starters', dietType: 'non-veg',
    price: 380, available: true,
    description: 'Succulent prawns with zesty cocktail sauce, fresh lettuce, and lemon wedges.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
    tags: ['Seafood', 'Classic'],
  },
  {
    id: 's5', name: 'Mushroom Crispy', category: 'starters', dietType: 'veg',
    price: 220, available: true,
    description: 'Button mushrooms in a light crispy batter, tossed with herbs and served with dipping sauce.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=600&q=80',
    tags: ['Crispy', 'Vegetarian'],
  },
  {
    id: 's6', name: 'Fish Fingers', category: 'starters', dietType: 'non-veg',
    price: 300, available: true,
    description: 'Golden crispy fish strips seasoned with herbs, served with tartar sauce.',
    image: 'https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=600&q=80',
    tags: ['Seafood', 'Crispy'],
  },

  // MAIN COURSE
  {
    id: 'm1', name: 'Butter Chicken', category: 'main-course', dietType: 'non-veg',
    price: 380, isPopular: true, available: true,
    description: 'Tender chicken in a rich, creamy tomato-based gravy with aromatic butter and fenugreek.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80',
    tags: ['Gravy', 'Creamy', 'Popular'],
  },
  {
    id: 'm2', name: 'Mutton Rogan Josh', category: 'main-course', dietType: 'non-veg',
    price: 450, isPopular: true, isSpicy: true, available: true,
    description: 'Slow-cooked Kashmiri style mutton in a fragrant red sauce with whole spices.',
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?w=600&q=80',
    tags: ['Kashmiri', 'Slow Cooked'],
  },
  {
    id: 'm3', name: 'Palak Paneer', category: 'main-course', dietType: 'veg',
    price: 280, available: true,
    description: 'Cottage cheese cubes in a smooth, spiced spinach gravy — healthy and delicious.',
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&q=80',
    tags: ['Vegetarian', 'Healthy'],
  },
  {
    id: 'm4', name: 'Prawn Masala', category: 'main-course', dietType: 'non-veg',
    price: 520, isPopular: true, available: true,
    description: 'Juicy prawns cooked in a spicy onion-tomato masala with coastal spices.',
    image: 'https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=600&q=80',
    tags: ['Seafood', 'Spicy'],
  },
  {
    id: 'm5', name: 'Dal Makhani', category: 'main-course', dietType: 'veg',
    price: 240, available: true,
    description: 'Slow-cooked black lentils in butter and cream, simmered overnight for rich flavor.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
    tags: ['Vegetarian', 'Classic'],
  },
  {
    id: 'm6', name: 'Chicken Chettinad', category: 'main-course', dietType: 'non-veg',
    price: 400, isSpicy: true, available: true,
    description: 'Authentic Chettinad style chicken with freshly ground pepper and aromatic kalpasi.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80',
    tags: ['South Indian', 'Spicy', 'Traditional'],
  },

  // BIRYANI
  {
    id: 'b1', name: 'gokul Special Biryani', category: 'biryani', dietType: 'non-veg',
    price: 480, isPopular: true, available: true,
    description: 'Our signature dum biryani — aged basmati rice with tender mutton, saffron, and secret spice blend.',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=80',
    tags: ['Signature', 'Dum Cooked', 'Must Try'],
  },
  {
    id: 'b2', name: 'Chicken Dum Biryani', category: 'biryani', dietType: 'non-veg',
    price: 360, isPopular: true, available: true,
    description: 'Aromatic basmati rice layered with spiced chicken, caramelized onions, and mint.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',
    tags: ['Dum Cooked', 'Aromatic'],
  },
  {
    id: 'b3', name: 'Prawn Biryani', category: 'biryani', dietType: 'non-veg',
    price: 520, available: true,
    description: 'Coastal style biryani with plump prawns, coconut, and aromatic spices.',
    image: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=600&q=80',
    tags: ['Seafood', 'Coastal'],
  },
  {
    id: 'b4', name: 'Veg Dum Biryani', category: 'biryani', dietType: 'veg',
    price: 280, available: true,
    description: 'Fragrant basmati layered with seasonal vegetables, paneer, and aromatic spices.',
    image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=600&q=80',
    tags: ['Vegetarian', 'Dum Cooked'],
  },
  {
    id: 'b5', name: 'Mutton Biryani', category: 'biryani', dietType: 'non-veg',
    price: 450, isPopular: true, available: true,
    description: 'Fall-off-the-bone mutton pieces slow-cooked with basmati rice in traditional dum style.',
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=80',
    tags: ['Traditional', 'Dum Cooked'],
  },

  // SOUTH INDIAN
  {
    id: 'si1', name: 'Masala Dosa', category: 'south-indian', dietType: 'veg',
    price: 120, isPopular: true, available: true,
    description: 'Crispy golden crepe stuffed with spiced potato filling, served with sambar and chutneys.',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&q=80',
    tags: ['Breakfast', 'Traditional'],
  },
  {
    id: 'si2', name: 'Idli Sambar', category: 'south-indian', dietType: 'veg',
    price: 100, available: true,
    description: 'Soft steamed rice cakes with hot sambar and coconut chutney — a timeless classic.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80',
    tags: ['Breakfast', 'Healthy'],
  },
  {
    id: 'si3', name: 'Chettinad Chicken Curry', category: 'south-indian', dietType: 'non-veg',
    price: 380, isSpicy: true, available: true,
    description: 'Bold, fiery Chettinad chicken with freshly ground spices — served with steam rice.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',
    tags: ['Traditional', 'Spicy'],
  },
  {
    id: 'si4', name: 'Pesarattu', category: 'south-indian', dietType: 'veg',
    price: 140, available: true,
    description: 'Green moong dal crepe with ginger-cumin filling, Andhra style with ginger chutney.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
    tags: ['Healthy', 'Protein Rich'],
  },

  // CHINESE
  {
    id: 'c1', name: 'Chicken Fried Rice', category: 'chinese', dietType: 'non-veg',
    price: 260, isPopular: true, available: true,
    description: 'Wok-tossed rice with chicken, vegetables, soy sauce, and sesame oil.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80',
    tags: ['Rice', 'Wok Fried'],
  },
  {
    id: 'c2', name: 'Gobi Manchurian', category: 'chinese', dietType: 'veg',
    price: 220, isPopular: true, available: true,
    description: 'Crispy cauliflower florets in a tangy, spicy Indo-Chinese sauce with spring onions.',
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=80',
    tags: ['Indo-Chinese', 'Vegetarian'],
  },
  {
    id: 'c3', name: 'Chicken Noodles', category: 'chinese', dietType: 'non-veg',
    price: 270, available: true,
    description: 'Hakka noodles stir-fried with chicken, vegetables, and classic Chinese sauces.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',
    tags: ['Noodles', 'Hakka'],
  },
  {
    id: 'c4', name: 'Veg Spring Rolls', category: 'chinese', dietType: 'veg',
    price: 180, available: true,
    description: 'Crispy spring rolls stuffed with shredded vegetables, served with sweet chili sauce.',
    image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',
    tags: ['Appetizer', 'Crispy'],
  },

  // DESSERTS
  {
    id: 'd1', name: 'Gulab Jamun', category: 'desserts', dietType: 'veg',
    price: 120, isPopular: true, available: true,
    description: 'Soft milk solid dumplings soaked in rose-cardamom sugar syrup, served warm.',
    image: 'https://images.unsplash.com/photo-1615341615893-f1e4357873e6?w=600&q=80',
    tags: ['Sweet', 'Traditional', 'Warm'],
  },
  {
    id: 'd2', name: 'Kheer', category: 'desserts', dietType: 'veg',
    price: 140, available: true,
    description: 'Creamy rice pudding with saffron, cardamom, and topped with pistachios and almonds.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
    tags: ['Creamy', 'Traditional'],
  },
  {
    id: 'd3', name: 'Rasgulla', category: 'desserts', dietType: 'veg',
    price: 110, available: true,
    description: 'Soft cottage cheese balls in light sugar syrup — a Bengali classic.',
    image: 'https://images.unsplash.com/photo-1542124937-403a3ee3ccc2?w=600&q=80',
    tags: ['Light', 'Bengali'],
  },
  {
    id: 'd4', name: 'Chocolate Brownie', category: 'desserts', dietType: 'veg',
    price: 180, available: true,
    description: 'Warm fudgy brownie with vanilla ice cream and hot chocolate sauce drizzle.',
    image: 'https://images.unsplash.com/photo-1589307357824-d4a55de3f193?w=600&q=80',
    tags: ['Western', 'Warm', 'Ice Cream'],
  },

  // BEVERAGES
  {
    id: 'bev1', name: 'Mango Lassi', category: 'beverages', dietType: 'veg',
    price: 120, isPopular: true, available: true,
    description: 'Chilled blend of fresh Alphonso mangoes, yogurt, and a hint of cardamom.',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=600&q=80',
    tags: ['Cold', 'Refreshing', 'Seasonal'],
  },
  {
    id: 'bev2', name: 'Rose Milk', category: 'beverages', dietType: 'veg',
    price: 100, available: true,
    description: 'Chilled milk with rose syrup and sabja seeds — a South Indian favorite.',
    image: 'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=600&q=80',
    tags: ['Cold', 'South Indian Classic'],
  },
  {
    id: 'bev3', name: 'Fresh Lime Soda', category: 'beverages', dietType: 'veg',
    price: 80, available: true,
    description: 'Zesty freshly squeezed lime with soda, sugar, and black salt — sweet or salted.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80',
    tags: ['Cold', 'Refreshing'],
  },
  {
    id: 'bev4', name: 'Masala Chai', category: 'beverages', dietType: 'veg',
    price: 60, available: true,
    description: 'Traditional spiced tea with ginger, cardamom, and cinnamon — brewed strong.',
    image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=600&q=80',
    tags: ['Hot', 'Spiced', 'Traditional'],
  },
];

export const CATEGORY_INFO = {
  starters: { label: 'Starters', emoji: '🥗', description: 'Begin your journey' },
  'main-course': { label: 'Main Course', emoji: '🍛', description: 'Heart of our kitchen' },
  biryani: { label: 'Biryani', emoji: '🍚', description: 'Our pride & glory' },
  'south-indian': { label: 'South Indian', emoji: '🥞', description: 'Authentic flavors' },
  chinese: { label: 'Chinese', emoji: '🥢', description: 'Indo-Chinese delights' },
  desserts: { label: 'Desserts', emoji: '🍮', description: 'Sweet endings' },
  beverages: { label: 'Beverages', emoji: '🥤', description: 'Refreshing sips' },
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1', name: 'Arjun Krishnamurthy', rating: 5,
    comment: 'The Gokul Special Biryani is absolutely divine! The aroma alone will transport you to another world. This is now my family\'s go-to restaurant for every celebration.',
    date: '2024-12-15', location: 'Chennai',
  },
  {
    id: 't2', name: 'Priya Raghavan', rating: 5,
    comment: 'Impeccable food quality and outstanding service. The Mutton Rogan Josh melts in your mouth. Perfect ambiance for a romantic dinner. Highly recommended!',
    date: '2024-11-28', location: 'Coimbatore',
  },
  {
    id: 't3', name: 'Mohammed Farhan', rating: 5,
    comment: 'Best restaurant in the area by far! The Seekh Kebabs are crispy outside, juicy inside. Staff are warm and attentive. We visit every weekend now!',
    date: '2024-12-02', location: 'Trichy',
  },
  {
    id: 't4', name: 'Deepa Sundaram', rating: 4,
    comment: 'Lovely dining experience with my family. The kids loved the Chicken 65 and we adults enjoyed the Chettinad curry. Great value for the quality offered.',
    date: '2024-10-20', location: 'Madurai',
  },
  {
    id: 't5', name: 'Ravi Shankar', rating: 5,
    comment: 'Celebrated our anniversary here and it was magical. The staff remembered our preference from last visit. The Gulab Jamun dessert was warm perfection!',
    date: '2024-11-05', location: 'Salem',
  },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 'g1', src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', alt: 'Elegant dining room', category: 'interior', width: 800, height: 600 },
  { id: 'g2', src: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&q=80', alt: 'Signature biryani', category: 'food', width: 800, height: 1000 },
  { id: 'g3', src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', alt: 'Restaurant ambiance', category: 'ambiance', width: 800, height: 600 },
  { id: 'g4', src: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80', alt: 'Butter chicken', category: 'food', width: 800, height: 800 },
  { id: 'g5', src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80', alt: 'Bar area', category: 'interior', width: 800, height: 1000 },
  { id: 'g6', src: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800&q=80', alt: 'Paneer tikka', category: 'food', width: 800, height: 600 },
  { id: 'g7', src: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80', alt: 'Private dining', category: 'events', width: 800, height: 600 },
  { id: 'g8', src: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=800&q=80', alt: 'Prawn biryani', category: 'food', width: 800, height: 1000 },
  { id: 'g9', src: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=80', alt: 'Wedding celebration', category: 'events', width: 800, height: 800 },
  { id: 'g10', src: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=800&q=80', alt: 'Kitchen setup', category: 'ambiance', width: 800, height: 600 },
  { id: 'g11', src: 'https://images.unsplash.com/photo-1615341615893-f1e43578af6c?w=800&q=80', alt: 'Dessert platter', category: 'food', width: 800, height: 800 },
  { id: 'g12', src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80', alt: 'Outdoor seating', category: 'ambiance', width: 800, height: 600 },
];

export const CHEFS: Chef[] = [
  {
    id: 'chef1', name: 'Ustaad Rashid Khan', role: 'Executive Chef',
    bio: 'With over 28 years of experience in Mughlai and North Indian cuisine, Ustaad Rashid brings the authentic flavors of Lucknow to every dish he creates.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80',
    speciality: 'Dum Biryani & Kebabs', experience: 28,
  },
  {
    id: 'chef2', name: 'Chef Muruganantham', role: 'Head Chef – South Indian',
    bio: 'A master of traditional Chettinad and Tamil cuisine, Chef Murugan trained under legendary cooks in Karaikudi and brings unmatched authenticity to our South Indian menu.',
    image: 'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=600&q=80',
    speciality: 'Chettinad Specialties', experience: 22,
  },
  {
    id: 'chef3', name: 'Chef Anita Sharma', role: 'Pastry & Desserts Chef',
    bio: 'Trained at Le Cordon Bleu and deeply rooted in Indian mithai traditions, Chef Anita creates desserts that beautifully bridge the classic and contemporary.',
    image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=600&q=80',
    speciality: 'Indian Fusion Desserts', experience: 15,
  },
];

export const STATS: StatItem[] = [
  { value: 15, suffix: '+', label: 'Years of Excellence', icon: '🏆' },
  { value: 50000, suffix: '+', label: 'Happy Customers', icon: '😊' },
  { value: 120, suffix: '+', label: 'Signature Dishes', icon: '🍽️' },
  { value: 4.9, suffix: '★', label: 'Average Rating', icon: '⭐' },
];

export const AVAILABLE_TIMES = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '6:00 PM',
  '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM',
  '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM',
];

export const BUSINESS_HOURS = [
  { day: 'Monday – Thursday', hours: '11:00 AM – 11:00 PM' },
  { day: 'Friday – Saturday', hours: '11:00 AM – 11:30 PM' },
  { day: 'Sunday', hours: '10:00 AM – 11:00 PM' },
];
