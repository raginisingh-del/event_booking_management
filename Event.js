const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: { type: Date },
  location: String,
  totalSeats: { type: Number, default: 0 },
  availableSeats: { type: Number, default: 0 },
  price: { type: Number, default: 0 },
  organizer: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Event || mongoose.model('Event', eventSchema);