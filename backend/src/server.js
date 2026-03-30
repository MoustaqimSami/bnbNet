import express from 'express';
import 'dotenv/config';
import authRoutes from './routes/auth.route.js';
import listingsRoutes from './routes/listings.route.js';
import handleListingRoutes from './routes/handleListing.route.js'
import favoritesRoutes from "./routes/favorites.route.js";
import reportsRoutes from "./routes/reports.route.js";
import bookingsRoutes from "./routes/bookings.route.js";
import reviewRoutes from './routes/reviews.route.js';
import hostRoutes from './routes/host.route.js';
import adminRoutes from './routes/authAdmin.route.js';
import userRoutes from './routes/users.route.js';
import conversationRoutes from './routes/conversation.route.js';
import propertyRoutes from './routes/properties.route.js'
import { connectDB } from './lib/db.js';
import cookieParser from 'cookie-parser';
import path from "path"
import cors from 'cors';
import { fileURLToPath } from 'url';

const app = express();
const port = process.env.PORT;
console.log("Starting server on port:", port);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// IMPORTANT FOR JWT COOKIES
app.use(cors({
  origin: "http://localhost:5173",  // Vite frontend
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/listings', listingsRoutes);
app.use('/api/handleListings', handleListingRoutes);
app.use("/api/favorites", favoritesRoutes);
app.use("/api/reports", reportsRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/hosts", hostRoutes);
app.use("/api/admin",adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/properties", propertyRoutes)
app.use("/api/conversations", conversationRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.listen(port, async () => {
  console.log(`Server listening on port: ${port}`);
  try {
    const connection = await connectDB.getConnection();
    console.log("Database connection successful.");
    console.log("Connected to host:", process.env.DB_HOST);
    console.log("Database name:", process.env.DB_NAME);
    console.log("Certificate Authority file:", process.env.MYSQL_SSL_CA || "Not provided");
    connection.release();
  } catch (err) {
    console.error("Database connection failed.");
    console.error("Error message:", err.message);
  }
});
