const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const healthRoutes = require('./routes/healthRoutes');
const profileRoutes = require('./routes/profileRoutes');
const internshipRoutes = require('./routes/internshipRoutes');


// Initialize express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows requests from your React frontend
app.use(express.json()); // Parses incoming JSON requests

// Routes
app.use('/api', healthRoutes);
app.use('/api', profileRoutes);
app.use('/api', internshipRoutes);

const allocationRoutes = require('./routes/allocationRoutes');
app.use('/api', allocationRoutes);

const statsRoutes = require('./routes/statsRoutes');
app.use('/api', statsRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Successfully connected to MongoDB Atlas!');
        // Start the server only after successful DB connection
        app.listen(PORT, () => {
            console.log(`Server is running on port: ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Database connection error:', err);
    });