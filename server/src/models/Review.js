import mongoose from "mongoose";
const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie", required: true },
  comment: { type: String, default: "" },
  stars: { type: Number, min:1, max:5, required: true },
}, { timestamps: true });
export default mongoose.model("Review", reviewSchema);
