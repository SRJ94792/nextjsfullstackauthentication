import mongoose from "mongoose";

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    const db = mongoose.connection;
    db.on("connected", () => {
      console.log("MongoDB connected");
    });
    db.on("error", console.error.bind(console, "MongoDB connection error:"));
    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB connection error", error);
    process.exit(1);
  }
}
export default connectDB;
