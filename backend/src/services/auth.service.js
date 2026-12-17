const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { users } = require('../data/db');

const SECRET = process.env.JWT_SECRET || 'zhashu-dev-secret';

const passwordHashes = {};
users.forEach((u) => {
  passwordHashes[u.id] = bcrypt.hashSync('123456', 8);
});

exports.login = (email, password) => {
  const user = users.find((u) => u.email === email);
  if (!user || !bcrypt.compareSync(password, passwordHashes[user.id])) return null;
  const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '2h' });
  return { token, user };
};

exports.verify = (token) => jwt.verify(token, SECRET);