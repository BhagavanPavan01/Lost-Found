const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  phone: { type: String },
  role: {
    type: String,
    enum: ['user', 'verifier', 'regional_admin', 'super_admin'],
    default: 'user'
  },
  country: { type: String },
  city: { type: String },
  preferredLanguage: { type: String, default: 'en' },
  verified: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
