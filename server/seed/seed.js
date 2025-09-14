import dotenv from "dotenv";
import { connectDB } from "../src/config/db.js";
import Movie from "../src/models/Movie.js";
import User from "../src/models/User.js";
import Review from "../src/models/Review.js";
dotenv.config();

const movies = [
  { title: "Big Buck Bunny", year: 2008, poster: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217", description: "A short animated comedy.", genres: ["Animation"] },
  { title: "Sintel", year: 2010, poster: "https://durian.blender.org/wp-content/uploads/2010/05/sintel_poster.jpg", description: "A fantasy adventure short.", genres: ["Animation"] },
  { title: "Tears of Steel", year: 2012, poster: "https://mango.blender.org/wp-content/uploads/2012/05/tears_of_steel.jpg", description: "A sci-fi short film.", genres: ["Sci-Fi"] },
  { title: "Elephants Dream", year: 2006, poster: "https://orange.blender.org/wp-content/themes/orange/images/media/gallery/ed_poster.jpg", description: "First open movie.", genres: ["Animation","Drama"] },
  { title: "For Bigger Blazes", year: 2013, poster: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg", description: "Sample clip poster.", genres: ["Short"] }
];

const admin = { name: "Admin", email: "admin@local", password: "Admin123!", isAdmin: true };
const user = { name: "Test User", email: "test@local", password: "Test123!" };

(async ()=>{
  await connectDB(process.env.MONGO_URI);
  await Movie.deleteMany({}); await Movie.insertMany(movies);
  await User.deleteMany({}); await User.create(admin); await User.create(user);
  await Review.deleteMany({});
  console.log("Seeded: 5 movies, admin (admin@local/Admin123!), test user (test@local/Test123!)");
  process.exit(0);
})();
