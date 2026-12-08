
const mongoose = require('mongoose');
const UserProduct = require('../models/UserProduct');
const auth = require('../middleware/auth');
const createPostForItem = require('../helpers/createPostForItem');

module.exports = function (router) {

  // Get my wishlist or shelf
  // Example: GET /api/me/products?list=wishlist
  router.get('/me/products', auth, async (req, res) => {
    try {
      const { list } = req.query;

      if (!['shelf', 'wishlist'].includes(list)) {
        return res.status(400).json({
          error: 'List must be shelf or wishlist'
        });
      }

      const products = await UserProduct.find({
        user: req.user._id,
        list: list
      }).sort({ createdAt: -1 });

      res.json(products);
    } catch (error) {
      console.error('Get products error:', error.message);
      res.status(500).json({ error: 'Could not retrieve saved products' });
    }
  });

  // Add a product to my wishlist or shelf
  // Example: POST /api/me/products
  router.post('/me/products', auth, async (req, res) => {
    try {
      const { list, product, shade, caption } = req.body;

      if (!['shelf', 'wishlist'].includes(list)) {
        return res.status(400).json({
          error: 'List must be shelf or wishlist'
        });
      }

      if (
        !product ||
        !Number.isInteger(Number(product.apiProductId)) ||
        !product.name
      ) {
        return res.status(400).json({
          error: 'Valid product information is required'
        });
      }

      const productSnapshot = {
        apiProductId: Number(product.apiProductId),
        name: product.name,
        brand: product.brand || '',
        image: product.image || '',
        productType: product.productType || '',
        category: product.category || ''
      };

      const itemFilter = {
        user: req.user._id,
        list: list,
        'product.apiProductId': productSnapshot.apiProductId
      };

      // Only post to the feed the first time a product is added to this list.
      const alreadySaved = await UserProduct.exists(itemFilter);

      const savedProduct = await UserProduct.findOneAndUpdate(
        itemFilter,
        {
          $set: {
            product: productSnapshot,
            shade: shade || {},
            caption: typeof caption === 'string' ? caption.trim() : ''
          }
        },
        {
          new: true,
          upsert: true,
          runValidators: true
        }
      );

      if (!alreadySaved) {
        await createPostForItem({
          userId: req.user._id,
          list,
          product: productSnapshot,
          shade: savedProduct.shade,
          caption: savedProduct.caption
        });
      }

      res.status(200).json(savedProduct);
    } catch (error) {
      console.error('Save product error:', error.message);
      res.status(500).json({ error: 'Could not save product' });
    }
  });


// Update the caption on a saved product
// Example: PUT /api/me/products/:id/caption
router.put('/me/products/:id/caption', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { caption } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: 'Invalid product ID' });
    }

    if (typeof caption !== 'string') {
      return res.status(400).json({ error: 'Caption must be text' });
    }

    const savedProduct = await UserProduct.findOneAndUpdate(
      {
        _id: id,
        user: req.user._id,
        list: { $in: ['shelf', 'wishlist'] }
      },
      {
        $set: { caption: caption.trim() }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!savedProduct) {
      return res.status(404).json({
        error: 'Saved product not found'
      });
    }

    res.json(savedProduct);
  } catch (error) {
    console.error('Update caption error:', error.message);
    res.status(500).json({ error: 'Could not update caption' });
  }
});

  // Remove a saved product
  // Example: DELETE /api/me/products/:id
  router.delete('/me/products/:id', auth, async (req, res) => {
    try {
      const { id } = req.params;

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ error: 'Invalid product ID' });
      }

      const result = await UserProduct.deleteOne({
        _id: id,
        user: req.user._id
      });

      if (result.deletedCount === 0) {
        return res.status(404).json({
          error: 'Saved product not found'
        });
      }

      res.json({ ok: true });
    } catch (error) {
      console.error('Delete product error:', error.message);
      res.status(500).json({ error: 'Could not delete product' });
    }
  });

};
