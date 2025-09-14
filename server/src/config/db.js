import mongoose from "mongoose";
export async function connectDB(uri){
  await mongoose.connect(uri, { dbName: "movie_app" });
  console.log("MongoDB connected");
}
