const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['lost', 'found'], required: true },
    category: { type: String, required: true },
    brand: { type: String },
    color: { type: String },
    description: { type: String },
    descriptionLanguage: { type: String, default: 'en' },
    timeLostOrFound: { type: Date, required: true },
    location: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true
        }
    },
    city: { type: String },
    country: { type: String },
    photos: [{
        url: String,
        cloudinaryId: String,
        imageEmbedding: [Number]
    }],
    textEmbedding: [Number],
    status: {
        type: String,
        enum: ['open', 'matched', 'claimed', 'closed'],
        default: 'open'
    }
}, { timestamps: true });

// Create 2dsphere index for geoNear queries
reportSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Report', reportSchema);
