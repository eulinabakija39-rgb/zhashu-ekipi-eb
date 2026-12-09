// Controller: merr kërkesën HTTP, validon, thërret service-in dhe kthen përgjigjen
const userService = require('../services/user.service');
const User = require('../models/user.model');

exports.getAll = (req, res) => {
  res.json(userService.findAll({ roli: req.query.roli }));
};

exports.getById = (req, res) => {
  const user = userService.findById(Number(req.params.id));
  if (!user) return res.status(404).json({ message: 'Përdoruesi nuk u gjet' });
  res.json(user);
};

exports.create = (req, res) => {
  const { emri, mbiemri, email, roli = 'student', fakulteti = '' } = req.body;

  if (!emri || !mbiemri || !email) {
    return res.status(400).json({ message: 'Emri, mbiemri dhe email-i janë të detyrueshëm' });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: 'Email-i nuk është valid' });
  }
  if (!User.ROLET.includes(roli)) {
    return res.status(400).json({ message: `Roli duhet të jetë: ${User.ROLET.join(', ')}` });
  }

  res.status(201).json(userService.create({ emri, mbiemri, email, roli, fakulteti }));
};

exports.remove = (req, res) => {
  if (!userService.remove(Number(req.params.id))) {
    return res.status(404).json({ message: 'Përdoruesi nuk u gjet' });
  }
  res.status(204).send();
};
