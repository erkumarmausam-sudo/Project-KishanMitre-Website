const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    nameHi: { type: String, required: true, trim: true },
    unit: { type: String, default: 'quintal' },
    basePrice: { type: Number, required: true },
    mspReference: { type: Number, default: 0 },
    season: { type: String, default: 'Rabi' },
    isDemo: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Crop', cropSchema);
