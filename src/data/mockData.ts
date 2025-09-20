import { Artisan, Product, Category } from '../types';

export const categories: Category[] = [
  { id: '1', name: 'Madhubani Art', icon: 'Palette', count: 12 },
  { id: '2', name: 'Mandana Drawing', icon: 'PenTool', count: 8 },
  { id: '3', name: 'Gond Art', icon: 'Circle', count: 10 },
  { id: '4', name: 'Warli Painting', icon: 'Triangle', count: 8 },
  { id: '5', name: 'Kalighat Art', icon: 'Brush', count: 12 },
  { id: '6', name: 'Pichwai Art', icon: 'Heart', count: 8 },
  { id: '7', name: 'Kerala Mural', icon: 'Sun', count: 6 },
  { id: '8', name: 'Kangra Painting', icon: 'Flower', count: 6 },
];

export const featuredArtisans: Artisan[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    location: 'Bihar, India',
    story: 'Master Madhubani artist preserving traditional folk art techniques passed down through generations.',
    specialties: ['Madhubani Art', 'Traditional Folk Art', 'Natural Dyes'],
    profileImage: 'https://images.pexels.com/photos/3776945/pexels-photo-3776945.jpeg',
    rating: 4.8,
    yearsOfExperience: 15,
    languages: ['Hindi', 'English', 'Maithili'],
  },
  {
    id: '2',
    name: 'Rajesh Gond',
    location: 'Madhya Pradesh, India',
    story: 'Renowned Gond artist creating vibrant paintings with intricate dot patterns and colorful details.',
    specialties: ['Gond Art', 'Dot Patterns', 'Traditional Motifs'],
    profileImage: 'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg',
    rating: 4.9,
    yearsOfExperience: 22,
    languages: ['Hindi', 'Gondi', 'English'],
  },
  {
    id: '3',
    name: 'Sunita Warli',
    location: 'Maharashtra, India',
    story: 'Traditional Warli artist creating simple yet expressive tribal paintings with natural themes.',
    specialties: ['Warli Painting', 'Tribal Art', 'Natural Themes'],
    profileImage: 'https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg',
    rating: 4.7,
    yearsOfExperience: 18,
    languages: ['Marathi', 'Hindi', 'English'],
  },
  {
    id: '4',
    name: 'Krishna Kalighat',
    location: 'West Bengal, India',
    story: 'Expert Kalighat painter known for bold outlines and expressive features in traditional Bengali art.',
    specialties: ['Kalighat Art', 'Bold Outlines', 'Expressive Features'],
    profileImage: 'https://images.pexels.com/photos/3776945/pexels-photo-3776945.jpeg',
    rating: 4.6,
    yearsOfExperience: 12,
    languages: ['Bengali', 'Hindi', 'English'],
  },
  {
    id: '5',
    name: 'Lakshmi Pichwai',
    location: 'Rajasthan, India',
    story: 'Devotional Pichwai artist creating intricate paintings with detailed cows, lotuses, and vibrant colors.',
    specialties: ['Pichwai Art', 'Devotional Paintings', 'Intricate Details'],
    profileImage: 'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg',
    rating: 4.8,
    yearsOfExperience: 20,
    languages: ['Hindi', 'Rajasthani', 'English'],
  },
];

// Raw data from your JSON
const rawArtData = [
  {
    "Title": "Madhubani Festival Scene",
    "Average_Rating": 4.53,
    "Rating_Number": 768,
    "Price": 7403.45,
    "Features": "Vibrant Colors, Collectible, Handmade Paper, Framed",
    "Description": "A Madhubani painting illustrating Festival Scene, with intricate borders and folk style.",
    "Category": "Madhubani Art",
    "Bought_Together": "Art Book, Easel Stand"
  },
  {
    "Title": "Mandana Decorative Pattern",
    "Average_Rating": 4.93,
    "Rating_Number": 588,
    "Price": 6634.65,
    "Features": "Textured Finish, Collectible, Vibrant Colors, Signed by Artist",
    "Description": "A Mandana drawing of Decorative Pattern, with traditional red and white geometric motifs used for rituals.",
    "Category": "Mandana Drawing",
    "Bought_Together": "Sacred Text, Miniature Sculpture"
  },
  {
    "Title": "Gond Peacock with Feathers",
    "Average_Rating": 4.3,
    "Rating_Number": 895,
    "Price": 12083.39,
    "Features": "Collectible, Textured Finish, Detailed Work, Handmade Paper, Original Piece",
    "Description": "A vibrant Gond painting depicting Peacock with Feathers, crafted with intricate dot patterns and colorful details.",
    "Category": "Gond Art",
    "Bought_Together": "Miniature Sculpture, Easel Stand"
  },
  {
    "Title": "Warli Tribal Dance",
    "Average_Rating": 3.85,
    "Rating_Number": 502,
    "Price": 12282.11,
    "Features": "Vibrant Colors, Handmade Paper, Signed by Artist, Eco-friendly Colors, Cultural Theme",
    "Description": "A Warli painting showing Tribal Dance, with simple white figures on mud backgrounds in tribal style.",
    "Category": "Warli Painting",
    "Bought_Together": "Easel Stand, Canvas Frame"
  },
  {
    "Title": "Kalighat Goddess Durga",
    "Average_Rating": 4.96,
    "Rating_Number": 913,
    "Price": 5722.58,
    "Features": "Handmade Paper, Detailed Work, Signed by Artist, Original Piece, Collectible",
    "Description": "A traditional Kalighat painting portraying Goddess Durga, known for bold outlines and expressive features.",
    "Category": "Kalighat Art",
    "Bought_Together": "Paint Brush Set, Brass Lamp"
  },
  {
    "Title": "Pichwai Shrinathji",
    "Average_Rating": 4.93,
    "Rating_Number": 896,
    "Price": 17049.78,
    "Features": "Collectible, Detailed Work, Vibrant Colors, Textured Finish, Framed",
    "Description": "A Pichwai devotional painting depicting Shrinathji, with detailed cows, lotuses, and vibrant colors.",
    "Category": "Pichwai Art",
    "Bought_Together": "Miniature Sculpture, Sacred Text"
  },
  {
    "Title": "Kerala Mural of Hanuman",
    "Average_Rating": 4.91,
    "Rating_Number": 850,
    "Price": 6508.93,
    "Features": "Handmade Paper, Eco-friendly Colors, Original Piece, Signed by Artist, Collectible",
    "Description": "A Kerala mural depicting Mural of Hanuman, painted with rich ochres, reds, and greens, reflecting temple tradition.",
    "Category": "Kerala Mural",
    "Bought_Together": "Miniature Sculpture, Decorative Lamp"
  },
  {
    "Title": "Kangra Nature Landscape",
    "Average_Rating": 4.7,
    "Rating_Number": 251,
    "Price": 3375.65,
    "Features": "Textured Finish, Handmade Paper, Signed by Artist",
    "Description": "A Kangra miniature painting illustrating Nature Landscape, detailed with romantic and naturalistic themes.",
    "Category": "Kangra Painting",
    "Bought_Together": "Decorative Lamp, Easel Stand"
  }
];

// Function to get product images based on category and index
const getProductImages = (category: string, _index: number): string[] => {
  const imageMap: { [key: string]: string[] } = {
    'Madhubani Art': [
      '/products/madhubani/festival-scene-1.jpg',
      '/products/madhubani/festival-scene-2.jpg',
      '/products/madhubani/festival-scene-3.jpg'
    ],
    'Mandana Drawing': [
      '/public/products/mandana/decorative-pattern-1.jpg',
      '/public/products/mandana/decorative-pattern-2.jpg',
      '/public/products/mandana/decorative-pattern-3.jpg'
    ],
    'Gond Art': [
      '/products/gond/peacock-feathers-1.jpg',
      '/products/gond/peacock-feathers-2.jpg',
      '/products/gond/peacock-feathers-3.jpg'
    ],
    'Warli Painting': [
      '/products/warli/tribal-dance-1.jpg',
      '/products/warli/tribal-dance-2.jpg',
      '/products/warli/tribal-dance-3.jpg'
    ],
    'Kalighat Art': [
      '/products/kalighat/goddess-durga-1.jpg',
      '/products/kalighat/goddess-durga-2.jpg',
      '/products/kalighat/goddess-durga-3.jpg'
    ],
    'Pichwai Art': [
      '/products/pichwai/shrinathji-1.jpg',
      '/products/pichwai/shrinathji-2.jpg',
      '/products/pichwai/shrinathji-3.jpg'
    ],
    'Kerala Mural': [
      '/products/kerala-mural/hanuman-1.jpg',
      '/products/kerala-mural/hanuman-2.jpg',
      '/products/kerala-mural/hanuman-3.jpg'
    ],
    'Kangra Painting': [
      '/products/kangra/nature-landscape-1.jpg',
      '/products/kangra/nature-landscape-2.jpg',
      '/products/kangra/nature-landscape-3.jpg'
    ]
  };

  return imageMap[category] || [
    '/products/default/artwork-1.jpg',
    '/products/default/artwork-2.jpg',
    '/products/default/artwork-3.jpg'
  ];
};

// Function to convert raw data to Product format
const convertToProduct = (item: any, index: number): Product => {
  const artisanMap: { [key: string]: { id: string; name: string } } = {
    'Madhubani Art': { id: '1', name: 'Priya Sharma' },
    'Mandana Drawing': { id: '2', name: 'Rajesh Gond' },
    'Gond Art': { id: '2', name: 'Rajesh Gond' },
    'Warli Painting': { id: '3', name: 'Sunita Warli' },
    'Kalighat Art': { id: '4', name: 'Krishna Kalighat' },
    'Pichwai Art': { id: '5', name: 'Lakshmi Pichwai' },
    'Kerala Mural': { id: '1', name: 'Priya Sharma' },
    'Kangra Painting': { id: '2', name: 'Rajesh Gond' }
  };

  const artisan = artisanMap[item.Category] || { id: '1', name: 'Priya Sharma' };

  return {
    id: (index + 1).toString(),
    artisanId: artisan.id,
    artisanName: artisan.name,
    title: item.Title,
    description: item.Description,
    price: Math.round(item.Price),
    images: getProductImages(item.Category, index),
    category: item.Category,
    materials: ['Handmade Paper', 'Natural Colors', 'Traditional Techniques'],
    craftingTime: '2-4 weeks',
    customizable: true,
    inStock: true,
    rating: item.Average_Rating,
    reviews: item.Rating_Number,
    features: item.Features.split(', '),
    boughtTogether: item.Bought_Together.split(', ')
  };
};

export const featuredProducts: Product[] = rawArtData.map(convertToProduct);