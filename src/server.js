import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { router as authRoutes } from './Routes/authRoutes.js'; // Import kiya
import { router as productRoutes} from './Routes/productRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// In routes ko use karne ke liye ye line add karen
app.use('/api/auth', authRoutes); 
app.use("/api/products", productRoutes)

app.get('/', (req, res) => {
  res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});