require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Category = require('../models/Category');
const Product = require('../models/Product');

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
  {
    name: 'Books & Stationery',
    slug: 'books-stationery',
    description: 'Bestselling books, notebooks, and office supplies',
    image: 'https://placehold.co/400x300?text=Books',
    displayOrder: 6,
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
        isFeatured: true,
      },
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
        isFeatured: true,
      },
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
        isFeatured: false,
      },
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
        isFeatured: true,
      },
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
        isFeatured: false,
      },
      {
        name: 'Hardcover Dotted Journal Notebook',
        slug: 'hardcover-dotted-journal-notebook',
        description: 'A5 120gsm thick paper notebook for notes and planning.',
        price: 499,
        discountPrice: 349,
        stock: 80,
        category: categoryMap['books-stationery'],
        brand: 'PaperCraft',
        images: ['https://placehold.co/600x600?text=Notebook'],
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

    console.log('Seeded 6 categories and 6 sample products successfully!');
  } catch (err) {
    console.error('Seed failed:', err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedData();
