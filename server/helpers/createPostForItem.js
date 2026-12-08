const Post = require('../models/Post');

// Creates the feed post for a product someone just added.
// list: 'shelf' | 'wishlist'. Never throws, so a post problem can't break adding the product.
module.exports = async function createPostForItem({ userId, list, product, shade, caption }) {
  try {
    return await Post.create({
      author: userId,
      type: list,
      caption: caption || '',
      product: {
        apiProductId: product.apiProductId,
        name: product.name,
        brand: product.brand,
        image: product.image,
        productType: product.productType,
        category: product.category,
      },
      shade,
    });
  } catch (err) {
    console.error('Could not create post for item:', err.message);
    return null;
  }
};