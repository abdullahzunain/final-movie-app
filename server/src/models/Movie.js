import mongoose from "mongoose";
const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: "" },
  year: { type: Number, default: 2024 },
  poster: { type: String, default: "" },
  genres: [{ type: String }],
  rating: { type: Number, default: 0 },
  ratingsCount: { type: Number, default: 0 }
}, { timestamps: true });
export default mongoose.model("Movie", movieSchema);
