const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/auth");

const sign = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

const publicUser = (user) => {
  const obj = user.toObject();
  delete obj.passwordHash;
  return obj;
};

module.exports = function (router) {
  router.post("/auth/register", async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res
        .status(400)
        .json({ error: "Username, email, and password are required" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters" });
    }
    const exists = await User.findOne({
      $or: [{ username: username.trim() }, { email: email.toLowerCase() }],
    });
    if (exists) {
      return res
        .status(400)
        .json({ error: "Username or email already in use" });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash });
    res.status(201).json({ token: sign(user), user: publicUser(user) });
  });

  router.post("/auth/login", async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const user = await User.findOne({ email: email.toLowerCase() });
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok)
      return res.status(401).json({ error: "Invalid email or password" });
    res.json({ token: sign(user), user: publicUser(user) });
  });

  router.get("/auth/me", auth, (req, res) => {
    res.json(req.user);
  });
};
