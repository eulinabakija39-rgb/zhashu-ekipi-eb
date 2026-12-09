// Controller: merr kërkesën HTTP, validon, thërret service-in dhe kthen përgjigjen
const registrationService = require('../services/registration.service');

exports.getAll = (req, res) => {
  const { userId, eventId } = req.query;
  res.json(registrationService.findAll({ userId, eventId }));
};

exports.getById = (req, res) => {
  const registration = registrationService.findById(Number(req.params.id));
  if (!registration) return res.status(404).json({ message: 'Regjistrimi nuk u gjet' });
  res.json(registration);
};

exports.create = (req, res) => {
  const { userId, eventId } = req.body;
  if (!userId || !eventId) {
    return res.status(400).json({ message: 'userId dhe eventId janë të detyrueshme' });
  }
  // Gabimet e biznesit (404 / 409) hidhen nga service-i dhe kapen nga errorHandler
  res.status(201).json(registrationService.create({ userId, eventId }));
};

exports.remove = (req, res) => {
  if (!registrationService.remove(Number(req.params.id))) {
    return res.status(404).json({ message: 'Regjistrimi nuk u gjet' });
  }
  res.status(204).send();
};
