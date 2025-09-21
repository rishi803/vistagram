import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' }); 

import { connectDB } from '@/lib/db';
import Post from '@/lib/models/post';

const seedData = [
  { "username": "travelerX", "imageUrl": "https://images.unsplash.com/photo-1549144511-f099e773c147?w=800&h=600&fit=crop", "caption": "Eiffel Tower glow!", "timestamp": "2025-09-20T10:00:00Z", "userId": "user1" },
  { "username": "hikerY", "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", "caption": "Machu Picchu vibes!", "timestamp": "2025-09-18T14:30:00Z", "userId": "user2" },
  { "username": "wanderZ", "imageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop", "caption": "Sunset at Maldives!", "timestamp": "2025-09-15T08:15:00Z", "userId": "user3" },
  { "username": "photoJ", "imageUrl": "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop", "caption": "Amazon rainforest!", "timestamp": "2025-09-12T12:00:00Z", "userId": "user4" },
  { "username": "cityL", "imageUrl": "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop", "caption": "Tokyo skyline!", "timestamp": "2025-09-10T09:45:00Z", "userId": "user5" },
  { "username": "natureK", "imageUrl": "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&h=600&fit=crop", "caption": "Sahara dunes!", "timestamp": "2025-09-07T16:20:00Z", "userId": "user6" },
  { "username": "snapM", "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", "caption": "Lake Como peace!", "timestamp": "2025-09-05T11:30:00Z", "userId": "user7" },
  { "username": "globeT", "imageUrl": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=600&fit=crop", "caption": "Colosseum history!", "timestamp": "2025-09-02T13:10:00Z", "userId": "user8" },
  { "username": "skyP", "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", "caption": "Northern lights!", "timestamp": "2025-08-30T20:00:00Z", "userId": "user9" },
  { "username": "riverQ", "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", "caption": "Nile River view!", "timestamp": "2025-08-27T07:25:00Z", "userId": "user10" },
  { "username": "mountainR", "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", "caption": "Alps adventure!", "timestamp": "2025-08-24T15:50:00Z", "userId": "user11" },
  { "username": "oceanS", "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", "caption": "Great Barrier Reef!", "timestamp": "2025-08-21T09:00:00Z", "userId": "user12" },
  { "username": "urbanV", "imageUrl": "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop", "caption": "NYC skyline!", "timestamp": "2025-08-18T18:30:00Z", "userId": "user13" },
  { "username": "wildW", "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", "caption": "Safari in Kenya!", "timestamp": "2025-08-15T11:15:00Z", "userId": "user14" },
  { "username": "explorerN", "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop", "caption": "Giza Pyramids!", "timestamp": "2025-08-10T14:40:00Z", "userId": "user15" }
];

async function seed() {
  try {
    await connectDB();
    await Post.deleteMany({}); // Clear existing posts
    await Post.insertMany(seedData);
    console.log('Seeded 15 posts successfully');
  } catch (error) {
    console.error('Seeding failed:', error);
  } finally {
    process.exit(0);
  }
}

seed();