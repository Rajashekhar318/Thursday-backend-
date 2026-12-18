import mongoose from "mongoose";

const connectdb = async () => {
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("Connected successfully");
  } catch (error) {
    console.log("Not connected successfully:", error.message);
    process.exit(1);
  }
};

export default connectdb;
