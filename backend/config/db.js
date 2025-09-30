import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const mongoUrl = process.env.MONGODB_URL;
    console.log("🔍 Using Mongo URL:", mongoUrl);

    if (!mongoUrl) {
      throw new Error("MONGODB_URL is missing in .env file");
    }

    const conn = await mongoose.connect(mongoUrl, {
      tls: true,
      tlsAllowInvalidCertificates: false,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ DB Connection Error:", error.message);
    process.exit(1);
  }
};

export default connectDb;
