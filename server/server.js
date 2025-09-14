import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./src/config/db.js";
import authRoutes from "./src/routes/auth.js";
import movieRoutes from "./src/routes/movies.js";
import reviewRoutes from "./src/routes/reviews.js";
import userRoutes from "./src/routes/users.js";

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || true, credentials: true }));
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/movie_app").then(()=>{
  app.listen(PORT, ()=> console.log(`Server running on ${PORT}`));
}).catch(err=>{ console.error(err); process.exit(1); });
