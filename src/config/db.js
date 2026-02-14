import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Ye process.env.MONGO_URI aapki .env file se connect karega
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    process.exit(1); // Agar connect na ho to server band ho jaye
  }
};

export default connectDB;