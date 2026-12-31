require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Category = require('../models/Category');
const Product = require('../models/Product');
const User = require('../models/User');

const DEFAULT_ADMIN_EMAIL =
  process.env.ADMIN_EMAIL || 'admin@demo-ecommerce.local';
const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@123';

const CATEGORIES = [
  {
    name: 'Electronics',
    slug: 'electronics',
    description: 'Smartphones, laptops, audio gear, and smart gadgets',
    image: 'https://placehold.co/400x300?text=Electronics',
    displayOrder: 1,
  },
  {
    name: 'Fashion',
    slug: 'fashion',
    description: 'Clothing, footwear, watches, and accessories',
    image: 'https://placehold.co/400x300?text=Fashion',
    displayOrder: 2,
  },
  {
    name: 'Home & Kitchen',
    slug: 'home-kitchen',
    description: 'Appliances, cookware, furniture, and home decor',
    image: 'https://placehold.co/400x300?text=Home+%26+Kitchen',
    displayOrder: 3,
  },
  {
    name: 'Beauty & Personal Care',
    slug: 'beauty-personal-care',
    description: 'Skincare, haircare, grooming, and fragrances',
    image: 'https://placehold.co/400x300?text=Beauty',
    displayOrder: 4,
  },
  {
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    description: 'Gym equipment, sportswear, and outdoor gear',
    image: 'https://placehold.co/400x300?text=Sports',
    displayOrder: 5,
  },
];

const seedData = async () => {
  try {
    await connectDB();

    const categoryMap = {};
    for (const cat of CATEGORIES) {
      const saved = await Category.findOneAndUpdate(
        { slug: cat.slug },
        { $set: cat },
        { upsert: true, new: true }
      );
      categoryMap[cat.slug] = saved._id;
    }

    const sampleProducts = [
      // 1. Electronics (5 products)
      {
        name: 'Wireless Noise-Canceling Headphones',
        slug: 'wireless-noise-canceling-headphones',
        description: 'Over-ear Bluetooth headphones with 30-hour battery life.',
        price: 4999,
        discountPrice: 3999,
        stock: 25,
        category: categoryMap['electronics'],
        brand: 'SoundCore',
        images: ['https://placehold.co/600x600?text=Headphones'],
        rating: 4.6,
        numReviews: 128,
        isFeatured: true,
      },
      {
        name: 'Smart Fitness Watch Pro',
        slug: 'smart-fitness-watch-pro',
        description: 'AMOLED display smartwatch with heart rate, SpO2, and GPS tracking.',
        price: 5999,
        discountPrice: 4499,
        stock: 30,
        category: categoryMap['electronics'],
        brand: 'PulseTech',
        images: ['https://placehold.co/600x600?text=Smart+Watch'],
        rating: 4.5,
        numReviews: 94,
        isFeatured: true,
      },
      {
        name: 'Mechanical Gaming Keyboard RGB',
        slug: 'mechanical-gaming-keyboard-rgb',
        description: 'Compact 75% mechanical keyboard with tactile switches and RGB backlight.',
        price: 3499,
        discountPrice: 2799,
        stock: 40,
        category: categoryMap['electronics'],
        brand: 'KeyForge',
        images: ['https://placehold.co/600x600?text=Keyboard'],
        rating: 4.7,
        numReviews: 76,
        isFeatured: false,
      },
      {
        name: '20000mAh Fast Charging Power Bank',
        slug: '20000mah-fast-charging-power-bank',
        description: '22.5W USB-C PD portable charger with dual output ports.',
        price: 1999,
        discountPrice: 1499,
        stock: 55,
        category: categoryMap['electronics'],
        brand: 'VoltMax',
        images: ['https://placehold.co/600x600?text=Power+Bank'],
        rating: 4.4,
        numReviews: 210,
        isFeatured: false,
      },
      {
        name: 'Portable Bluetooth Party Speaker',
        slug: 'portable-bluetooth-party-speaker',
        description: '20W stereo bass speaker with IPX6 water resistance.',
        price: 2999,
        discountPrice: 2299,
        stock: 20,
        category: categoryMap['electronics'],
        brand: 'SoundCore',
        images: ['https://placehold.co/600x600?text=Bluetooth+Speaker'],
        rating: 4.5,
        numReviews: 64,
        isFeatured: false,
      },

      // 2. Fashion (5 products)
      {
        name: 'Classic Cotton Oversized T-Shirt',
        slug: 'classic-cotton-oversized-tshirt',
        description: '100% combed cotton breathable everyday t-shirt.',
        price: 999,
        discountPrice: 699,
        stock: 60,
        category: categoryMap['fashion'],
        brand: 'UrbanWear',
        images: ['https://placehold.co/600x600?text=T-Shirt'],
        rating: 4.4,
        numReviews: 145,
        isFeatured: true,
      },
      {
        name: 'Slim Fit Stretch Denim Jeans',
        slug: 'slim-fit-stretch-denim-jeans',
        description: 'Comfortable mid-rise stretchable dark indigo denim jeans.',
        price: 2199,
        discountPrice: 1599,
        stock: 45,
        category: categoryMap['fashion'],
        brand: 'DenimCo',
        images: ['https://placehold.co/600x600?text=Denim+Jeans'],
        rating: 4.3,
        numReviews: 88,
        isFeatured: false,
      },
      {
        name: 'Lightweight Running Sneakers',
        slug: 'lightweight-running-sneakers',
        description: 'Breathable mesh upper sneakers with cushioned EVA sole.',
        price: 2999,
        discountPrice: 2199,
        stock: 35,
        category: categoryMap['fashion'],
        brand: 'StrideX',
        images: ['https://placehold.co/600x600?text=Sneakers'],
        rating: 4.6,
        numReviews: 112,
        isFeatured: true,
      },
      {
        name: 'Minimalist Analog Leather Watch',
        slug: 'minimalist-analog-leather-watch',
        description: 'Water-resistant stainless steel dial with genuine leather strap.',
        price: 2499,
        discountPrice: 1799,
        stock: 28,
        category: categoryMap['fashion'],
        brand: 'ChronoCraft',
        images: ['https://placehold.co/600x600?text=Analog+Watch'],
        rating: 4.5,
        numReviews: 53,
        isFeatured: false,
      },
      {
        name: 'Fleece Zip-Up Winter Hoodie',
        slug: 'fleece-zip-up-winter-hoodie',
        description: 'Warm brushed-fleece hoodie with kangaroo pockets.',
        price: 1799,
        discountPrice: 1299,
        stock: 50,
        category: categoryMap['fashion'],
        brand: 'UrbanWear',
        images: ['https://placehold.co/600x600?text=Hoodie'],
        rating: 4.4,
        numReviews: 79,
        isFeatured: false,
      },

      // 3. Home & Kitchen (5 products)
      {
        name: 'Stainless Steel Electric Kettle',
        slug: 'stainless-steel-electric-kettle',
        description: '1.5L rapid boil electric kettle with auto shut-off.',
        price: 1799,
        discountPrice: 1299,
        stock: 40,
        category: categoryMap['home-kitchen'],
        brand: 'HomePro',
        images: ['https://placehold.co/600x600?text=Kettle'],
        rating: 4.5,
        numReviews: 162,
        isFeatured: false,
      },
      {
        name: 'Non-Stick Granite Cookware Set (3 Pcs)',
        slug: 'non-stick-granite-cookware-set-3pcs',
        description: 'Induction-compatible fry pan, kadhai, and lid with PFOA-free coating.',
        price: 3499,
        discountPrice: 2599,
        stock: 25,
        category: categoryMap['home-kitchen'],
        brand: 'ChefAura',
        images: ['https://placehold.co/600x600?text=Cookware+Set'],
        rating: 4.6,
        numReviews: 91,
        isFeatured: true,
      },
      {
        name: 'Digital Air Fryer (4.5L)',
        slug: 'digital-air-fryer-4-5l',
        description: 'Oil-free cooking air fryer with 8 preset modes and LED touch panel.',
        price: 6499,
        discountPrice: 4899,
        stock: 18,
        category: categoryMap['home-kitchen'],
        brand: 'HomePro',
        images: ['https://placehold.co/600x600?text=Air+Fryer'],
        rating: 4.7,
        numReviews: 134,
        isFeatured: true,
      },
      {
        name: 'Cotton Percale Bedsheet Set (Queen)',
        slug: 'cotton-percale-bedsheet-set-queen',
        description: '300 thread count 100% cotton bedsheet with 2 pillow covers.',
        price: 1599,
        discountPrice: 1099,
        stock: 48,
        category: categoryMap['home-kitchen'],
        brand: 'LoomNest',
        images: ['https://placehold.co/600x600?text=Bedsheet'],
        rating: 4.3,
        numReviews: 67,
        isFeatured: false,
      },
      {
        name: 'Airtight Glass Storage Jar Set (6 Pcs)',
        slug: 'airtight-glass-storage-jar-set-6pcs',
        description: 'Borosilicate glass kitchen containers with bamboo lids.',
        price: 1299,
        discountPrice: 899,
        stock: 60,
        category: categoryMap['home-kitchen'],
        brand: 'ChefAura',
        images: ['https://placehold.co/600x600?text=Storage+Jars'],
        rating: 4.5,
        numReviews: 54,
        isFeatured: false,
      },

      // 4. Beauty & Personal Care (5 products)
      {
        name: 'Vitamin C Brightening Face Serum',
        slug: 'vitamin-c-brightening-face-serum',
        description: 'Daily hydrating serum for glowing and even-toned skin.',
        price: 799,
        discountPrice: 599,
        stock: 50,
        category: categoryMap['beauty-personal-care'],
        brand: 'GlowLab',
        images: ['https://placehold.co/600x600?text=Serum'],
        rating: 4.6,
        numReviews: 198,
        isFeatured: true,
      },
      {
        name: 'SPF 50 PA++++ Matte Sunscreen Gel',
        slug: 'spf-50-matte-sunscreen-gel',
        description: 'Broad-spectrum lightweight sunscreen with zero white cast.',
        price: 599,
        discountPrice: 449,
        stock: 70,
        category: categoryMap['beauty-personal-care'],
        brand: 'GlowLab',
        images: ['https://placehold.co/600x600?text=Sunscreen'],
        rating: 4.7,
        numReviews: 245,
        isFeatured: true,
      },
      {
        name: 'Argan Oil Repair Shampoo (300ml)',
        slug: 'argan-oil-repair-shampoo-300ml',
        description: 'Sulfate-free nourishing shampoo for dry and frizzy hair.',
        price: 649,
        discountPrice: 499,
        stock: 45,
        category: categoryMap['beauty-personal-care'],
        brand: 'BotaniCare',
        images: ['https://placehold.co/600x600?text=Shampoo'],
        rating: 4.4,
        numReviews: 87,
        isFeatured: false,
      },
      {
        name: 'Cordless Beard & Hair Trimmer',
        slug: 'cordless-beard-hair-trimmer',
        description: 'Stainless steel blades with 90-min runtime and USB-C charging.',
        price: 1699,
        discountPrice: 1299,
        stock: 32,
        category: categoryMap['beauty-personal-care'],
        brand: 'GroomPro',
        images: ['https://placehold.co/600x600?text=Trimmer'],
        rating: 4.5,
        numReviews: 118,
        isFeatured: false,
      },
      {
        name: 'Hyaluronic Acid Hydrating Moisturizer',
        slug: 'hyaluronic-acid-hydrating-moisturizer',
        description: 'Oil-free 24-hour barrier repair gel cream for all skin types.',
        price: 699,
        discountPrice: 529,
        stock: 55,
        category: categoryMap['beauty-personal-care'],
        brand: 'GlowLab',
        images: ['https://placehold.co/600x600?text=Moisturizer'],
        rating: 4.5,
        numReviews: 103,
        isFeatured: false,
      },

      // 5. Sports & Fitness (5 products)
      {
        name: 'Anti-Slip Yoga Mat (6mm)',
        slug: 'anti-slip-yoga-mat-6mm',
        description: 'High-density cushioned mat with carry strap.',
        price: 1299,
        discountPrice: 899,
        stock: 35,
        category: categoryMap['sports-fitness'],
        brand: 'FitZone',
        images: ['https://placehold.co/600x600?text=Yoga+Mat'],
        rating: 4.5,
        numReviews: 140,
        isFeatured: false,
      },
      {
        name: 'Adjustable Dumbbell Set (20kg Pair)',
        slug: 'adjustable-dumbbell-set-20kg',
        description: 'Cast iron weight plates with chrome rods and spinlock collars.',
        price: 3999,
        discountPrice: 3199,
        stock: 20,
        category: categoryMap['sports-fitness'],
        brand: 'IronCore',
        images: ['https://placehold.co/600x600?text=Dumbbells'],
        rating: 4.7,
        numReviews: 96,
        isFeatured: true,
      },
      {
        name: 'Resistance Bands Set (5 Levels)',
        slug: 'resistance-bands-set-5-levels',
        description: 'Natural latex workout bands with door anchor and handles.',
        price: 999,
        discountPrice: 699,
        stock: 65,
        category: categoryMap['sports-fitness'],
        brand: 'FitZone',
        images: ['https://placehold.co/600x600?text=Resistance+Bands'],
        rating: 4.4,
        numReviews: 82,
        isFeatured: false,
      },
      {
        name: 'Insulated Stainless Steel Gym Bottle (1L)',
        slug: 'insulated-steel-gym-bottle-1l',
        description: 'Double-wall vacuum flask keeps water cold for 24 hours.',
        price: 899,
        discountPrice: 649,
        stock: 75,
        category: categoryMap['sports-fitness'],
        brand: 'HydroPeak',
        images: ['https://placehold.co/600x600?text=Gym+Bottle'],
        rating: 4.6,
        numReviews: 115,
        isFeatured: false,
      },
      {
        name: 'Speed Skipping Jump Rope',
        slug: 'speed-skipping-jump-rope',
        description: 'Tangle-free steel cable jump rope with ball bearings and foam grip.',
        price: 499,
        discountPrice: 349,
        stock: 90,
        category: categoryMap['sports-fitness'],
        brand: 'FitZone',
        images: ['https://placehold.co/600x600?text=Jump+Rope'],
        rating: 4.5,
        numReviews: 68,
        isFeatured: false,
      },
    ];

    for (const prod of sampleProducts) {
      await Product.findOneAndUpdate(
        { slug: prod.slug },
        { $set: prod },
        { upsert: true, new: true }
      );
    }

    let adminUser = await User.findOne({ email: DEFAULT_ADMIN_EMAIL });
    if (!adminUser) {
      adminUser = new User({
        name: 'Admin',
        email: DEFAULT_ADMIN_EMAIL,
        password: DEFAULT_ADMIN_PASSWORD,
        role: 'admin',
        isVerified: true,
      });
      await adminUser.save();
    } else {
      adminUser.role = 'admin';
      adminUser.isVerified = true;
      await adminUser.save();
    }

    console.log('Seeded 5 categories, 25 sample products, and default admin successfully!');
    console.log(`Default Admin -> Email: ${DEFAULT_ADMIN_EMAIL} | Password: ${DEFAULT_ADMIN_PASSWORD}`);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedData();
