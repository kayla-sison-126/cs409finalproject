
const mongoose = require('mongoose');

const productSnapshot = {
  apiProductId: { type: Number, required: true },
  name: String,
  brand: String,
  image: String,
  productType: String,
  category: String,
};

const schema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  list: {
    type: String,
    enum: ['shelf', 'wishlist'],
    required: true
  },
  product: productSnapshot,
  shade: {
    name: String,
    hex: String
  },
  caption: {
    type: String,
    default: ''
  }
}, { timestamps: true });

schema.index(
  { user: 1, list: 1, 'product.apiProductId': 1 },
  { unique: true }
);

module.exports = mongoose.model('UserProduct', schema);
