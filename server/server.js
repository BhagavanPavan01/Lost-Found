const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);

const PORT = process.env.PORT || 5000;
let MONGODB_URI = process.env.MONGODB_URI;

const startServer = async () => {
    if (!MONGODB_URI || MONGODB_URI.includes('127.0.0.1')) {
        console.log('No external MONGODB_URI found, spinning up in-memory MongoDB for local testing...');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongoServer = await MongoMemoryServer.create();
        MONGODB_URI = mongoServer.getUri();
    }

    mongoose.connect(MONGODB_URI)
        .then(() => {
            console.log('Connected to MongoDB at', MONGODB_URI);
            app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            });
        })
        .catch((err) => {
            console.error('MongoDB connection error:', err);
        });
};

startServer();
