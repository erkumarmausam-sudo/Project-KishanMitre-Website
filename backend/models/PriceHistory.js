const mongoose = require('mongoose');

const priceHistorySchema = new mongoose.Schema(
  {
    cropId: { type: String, required: true, index: true },
    mandiId: { type: String, required: true, index: true },
    date: { type: Date, required: true },
    price: { type: Number, required: true },
    demandIndex: { type: Number, required: true },
    arrivalsTonnes: { type: Number, default: 0 },
    isDemo: { type: Boolean, default: true }
  },
  { timestamps: true }
);

priceHistorySchema.index({ cropId: 1, mandiId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('PriceHistory', priceHistorySchema);
