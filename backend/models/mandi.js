const mongoose = require('mongoose');

const mandiSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    nameHi: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    distanceKm: { type: Number, required: true },
    baseTransportPerQuintal: { type: Number, required: true },
    priceModifiers: {
      wheat: { type: Number, default: 0 },
      paddy: { type: Number, default: 0 },
      mustard: { type: Number, default: 0 }
    },
    isDemo: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Mandi', mandiSchema);
