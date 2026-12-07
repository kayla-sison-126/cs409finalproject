const mongoose = require('mongoose');
const User = require('../models/User');
const UserProduct = require('../models/UserProduct');
const auth = require('../middleware/auth');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PUBLIC_FIELDS = '-passwordHash -email';

module.exports = function (router) {
  // search by username
  router.get('/users', async (req, res) => {
    const q = (req.query.q || '').trim();
    const filter = q ? { username: new RegExp(escapeRegex(q), 'i') } : {};
    const users = await User.find(filter).select(PUBLIC_FIELDS).limit(20);
    res.json(users);
  });

  // update my profile
  router.put('/users/me', auth, async (req, res) => {
    const { name, bio } = req.body;
    const update = {};
    if (name !== undefined) {
      if (typeof name !== 'string' || name.length > 50) {
        return res.status(400).json({ error: 'Name must be 50 characters or fewer' });
      }
      update.name = name.trim();
    }
    if (bio !== undefined) {
      if (typeof bio !== 'string' || bio.length > 300) {
        return res.status(400).json({ error: 'Bio must be 300 characters or fewer' });
      }
      update.bio = bio.trim();
    }
    const user = await User.findByIdAndUpdate(req.user._id, update, { new: true })
      .select('-passwordHash');
    res.json(user);
  });

  // profile and counts
  router.get('/users/:id', async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ error: 'User not found' });
    const user = await User.findById(id).select(PUBLIC_FIELDS);
    if (!user) return res.status(404).json({ error: 'User not found' });
    const productCount = await UserProduct.countDocuments({ user: id, list: 'shelf' });
    res.json({ user, productCount, friendCount: user.friends.length });
  });

  // add a friend
  router.post('/users/:id/friend', auth, async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ error: 'User not found' });
    if (id === req.user._id.toString()) {
      return res.status(400).json({ error: "You can't friend yourself!" });
    }
    if (!(await User.exists({ _id: id }))) return res.status(404).json({ error: 'User not found' });
    await User.updateOne({ _id: req.user._id }, { $addToSet: { friends: id } });
    res.json({ ok: true });
  });

  // remove a friend
  router.delete('/users/:id/friend', auth, async (req, res) => {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(404).json({ error: 'User not found' });
    await User.updateOne({ _id: req.user._id }, { $pull: { friends: id } });
    res.json({ ok: true });
  });
};