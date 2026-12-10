// Service: logjika e të dhënave për User
const db = require('../data/db');
const User = require('../models/user.model');
const HttpError = require('../utils/httpError');

exports.findAll = ({ roli } = {}) =>
  roli ? db.users.filter((u) => u.roli === roli) : db.users;

exports.findById = (id) => db.users.find((u) => u.id === id);

exports.create = ({ emri, mbiemri, email, roli, fakulteti }) => {
  if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new HttpError(409, 'Ekziston tashmë një përdorues me këtë email');
  }
  const user = new User(db.nextId.users++, emri, mbiemri, email, roli, fakulteti);
  db.users.push(user);
  return user;
};

exports.remove = (id) => {
  const index = db.users.findIndex((u) => u.id === id);
  if (index === -1) return false;
  db.users.splice(index, 1);
  // Fshijmë edhe regjistrimet e përdoruesit
  for (let i = db.registrations.length - 1; i >= 0; i--) {
    if (db.registrations[i].userId === id) db.registrations.splice(i, 1);
  }
  return true;
};
