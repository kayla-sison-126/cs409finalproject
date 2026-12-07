const mongoose = require('mongoose');
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const { requireAuth, optionalAuth } = require('../middleware/tempAuth');
// When Member 1's auth is merged, change the line above to:
// const { requireAuth, optionalAuth } = require('../middleware/auth');

function shape(post, me) {
  const p = post.toObject();
  return {
    _id: p._id, author: p.author, type: p.type, caption: p.caption,
    product: p.product, shade: p.shade,
    likeCount: p.likes.length,
    likedByMe: me ? p.likes.some(id => id.equals(me._id)) : false,
    commentCount: p.commentCount, createdAt: p.createdAt,
  };
}

module.exports = function (router) {
  // Feed or a single user's posts
  router.get('/posts', optionalAuth, async function (req, res, next) {
    try {
      const { scope = 'feed', userId, category, type } = req.query;
      const filter = {};
      if (scope === 'user') {
        if (!mongoose.isValidObjectId(userId)) return res.status(400).json({ error: 'Valid userId required' });
        filter.author = userId;
      } else {
        if (!req.user) return res.status(401).json({ error: 'Login required' });
        filter.author = { $in: [req.user._id, ...req.user.friends] };
      }
      if (type) filter.type = type;
      if (category) filter['product.category'] = category;
      const posts = await Post.find(filter).sort({ createdAt: -1 }).limit(50)
        .populate('author', 'username name');
      res.json(posts.map(p => shape(p, req.user)));
    } catch (e) { next(e); }
  });

  router.post('/posts', requireAuth, async function (req, res, next) {
    try {
      const { type, caption, product, shade } = req.body;
      if (!['shelf', 'wishlist'].includes(type)) return res.status(400).json({ error: 'type must be shelf or wishlist' });
      if (!product || !product.name || product.apiProductId == null) return res.status(400).json({ error: 'product with name and apiProductId required' });
      const post = await Post.create({ author: req.user._id, type, caption: caption || '', product, shade });
      await post.populate('author', 'username name');
      res.status(201).json(shape(post, req.user));
    } catch (e) { next(e); }
  });

  router.delete('/posts/:id', requireAuth, async function (req, res, next) {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Bad id' });
      const post = await Post.findById(req.params.id);
      if (!post) return res.status(404).json({ error: 'Post not found' });
      if (!post.author.equals(req.user._id)) return res.status(403).json({ error: 'Not your post' });
      await Comment.deleteMany({ post: post._id });
      await post.deleteOne();
      res.json({ ok: true });
    } catch (e) { next(e); }
  });

  router.post('/posts/:id/like', requireAuth, async function (req, res, next) {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Bad id' });
      const post = await Post.findById(req.params.id);
      if (!post) return res.status(404).json({ error: 'Post not found' });
      const liked = post.likes.some(u => u.equals(req.user._id));
      if (liked) post.likes.pull(req.user._id); else post.likes.push(req.user._id);
      await post.save();
      res.json({ liked: !liked, likeCount: post.likes.length });
    } catch (e) { next(e); }
  });

  router.get('/posts/:id/comments', async function (req, res, next) {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Bad id' });
      const comments = await Comment.find({ post: req.params.id }).sort({ createdAt: 1 })
        .populate('author', 'username name');
      res.json(comments);
    } catch (e) { next(e); }
  });

  router.post('/posts/:id/comments', requireAuth, async function (req, res, next) {
    try {
      if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Bad id' });
      const text = (req.body.text || '').trim();
      if (!text) return res.status(400).json({ error: 'Comment cannot be empty' });
      if (text.length > 500) return res.status(400).json({ error: 'Comment too long (500 max)' });
      const post = await Post.findById(req.params.id);
      if (!post) return res.status(404).json({ error: 'Post not found' });
      const comment = await Comment.create({ post: post._id, author: req.user._id, text });
      await Post.updateOne({ _id: post._id }, { $inc: { commentCount: 1 } });
      await comment.populate('author', 'username name');
      res.status(201).json(comment);
    } catch (e) { next(e); }
  });
};