
require('dotenv').config(); // Load environment variables first!
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import routes
const enquiryRoutes = require('./routes/enquiryRoutes');

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Mount Routes
app.use('/api/enquiry', enquiryRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});