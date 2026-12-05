const mongoose = require('mongoose');
module.exports = mongoose.model('Post', new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['shelf', 'wishlist'], required: true },
  caption: { type: String, default: '' },
  product: { apiProductId: Number, name: String, brand: String, image: String,
             productType: String, category: String },
  shade: { name: String, hex: String },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  commentCount: { type: Number, default: 0 },
}, { timestamps: true }));