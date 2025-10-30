const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Experience = require('../models/Experience');
const connectDB = require('../config/database');

dotenv.config();

const experiences = [
  {
    title: "Kayaking",
    description: "Curated small-group experience. Certified guide. Safety first with gear included. Helmet and Life jackets along with an expert will accompany in kayaking.",
    location: "Udupi",
    price: 999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800",
    slots: [
      { date: "2025-10-22", time: "07:00", booked: false, capacity: 4 },
      { date: "2025-10-22", time: "09:00", booked: false, capacity: 2 },
      { date: "2025-10-22", time: "11:00", booked: false, capacity: 5 },
      { date: "2025-10-22", time: "13:00", booked: true, capacity: 0 },
      { date: "2025-10-23", time: "07:00", booked: false, capacity: 3 },
      { date: "2025-10-23", time: "09:00", booked: false, capacity: 5 },
      { date: "2025-10-24", time: "09:00", booked: false, capacity: 4 },
      { date: "2025-10-25", time: "09:00", booked: false, capacity: 5 },
      { date: "2025-10-26", time: "09:00", booked: false, capacity: 5 }
    ]
  },
  {
    title: "Nandi Hills Sunrise",
    description: "Curated small-group experience. Certified guide. Safety first with gear included. Experience the breathtaking sunrise from Nandi Hills.",
    location: "Bangalore",
    price: 899,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    slots: [
      { date: "2025-10-22", time: "05:00", booked: false, capacity: 3 },
      { date: "2025-10-22", time: "06:00", booked: false, capacity: 5 },
      { date: "2025-10-23", time: "05:00", booked: false, capacity: 4 },
      { date: "2025-10-24", time: "05:00", booked: false, capacity: 5 },
      { date: "2025-10-25", time: "05:00", booked: false, capacity: 2 }
    ]
  },
  {
    title: "Coffee Trail",
    description: "Curated small-group experience. Certified guide. Safety first with gear included. Explore the aromatic coffee estates of Coorg.",
    location: "Coorg",
    price: 1299,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800",
    slots: [
      { date: "2025-10-22", time: "08:00", booked: false, capacity: 4 },
      { date: "2025-10-22", time: "10:00", booked: false, capacity: 3 },
      { date: "2025-10-23", time: "08:00", booked: false, capacity: 5 },
      { date: "2025-10-24", time: "08:00", booked: false, capacity: 5 }
    ]
  },
  {
    title: "Kayaking",
    description: "Curated small-group experience. Certified guide. Safety first with gear included. Helmet and Life jackets along with an expert will accompany in kayaking.",
    location: "Udupi, Karnataka",
    price: 999,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1539650116574-75c0c6e7366b?w=800",
    slots: [
      { date: "2025-10-22", time: "07:00", booked: false, capacity: 5 },
      { date: "2025-10-23", time: "09:00", booked: false, capacity: 4 },
      { date: "2025-10-24", time: "09:00", booked: false, capacity: 5 }
    ]
  },
  {
    title: "Boat Cruise",
    description: "Curated small-group experience. Certified guide. Safety first with gear included. Enjoy a serene boat cruise through the Sunderbans.",
    location: "Sunderban",
    price: 999,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800",
    slots: [
      { date: "2025-10-22", time: "10:00", booked: false, capacity: 3 },
      { date: "2025-10-23", time: "10:00", booked: false, capacity: 5 },
      { date: "2025-10-24", time: "10:00", booked: false, capacity: 4 }
    ]
  },
  {
    title: "Bunjee Jumping",
    description: "Curated small-group experience. Certified guide. Safety first with gear included. Experience the ultimate adrenaline rush.",
    location: "Manali",
    price: 999,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1470235052662-9d1ccaa0cc59?w=800",
    slots: [
      { date: "2025-10-22", time: "09:00", booked: false, capacity: 2 },
      { date: "2025-10-23", time: "09:00", booked: false, capacity: 5 },
      { date: "2025-10-24", time: "09:00", booked: false, capacity: 3 }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing experiences
    await Experience.deleteMany({});
    console.log('Cleared existing experiences');
    
    // Insert new experiences
    await Experience.insertMany(experiences);
    console.log(`Seeded ${experiences.length} experiences`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

