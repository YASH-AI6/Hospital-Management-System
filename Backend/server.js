import { config } from "dotenv";
config(); // load .env from Backend/.env

import app from "./app.js";
import cloudinary from "cloudinary";
import { dbConnection } from "./database/dbConnection.js";

// Connect to MongoDB
dbConnection();

// Configure Cloudinary
cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Start server
const PORT = process.env.PORT || 5000; // fallback to 5000 if PORT undefined
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
