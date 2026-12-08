const auth = require('./auth');

// Like auth, but lets the request through without a user when no token is sent.
// A token that is sent but invalid is still rejected with 401.
module.exports = function optionalAuth(req, res, next) {
  if (!req.headers.authorization) return next();
  return auth(req, res, next);
};
