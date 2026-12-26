const registrationService = require('../services/registration.service');
const { users, events } = require('../data/db');

const isOrganizator = (req) => {
  const user = users.find((u) => u.id === req.user.id);
  return !!user && user.roli === 'organizator';
};

exports.getAll = (req, res) => {
  const { eventId } = req.query;
  const userId = isOrganizator(req) ? req.query.userId : req.user.id;
  res.json(registrationService.findAll({ userId, eventId }));
};

exports.getById = (req, res) => {
  const registration = registrationService.findById(Number(req.params.id));
  if (!registration || (!isOrganizator(req) && registration.userId !== req.user.id)) {
    return res.status(404).json({ message: 'Regjistrimi nuk u gjet' });
  }
  res.json(registration);
};

exports.create = (req, res) => {
  const { eventId } = req.body;
  if (!eventId) {
    return res.status(400).json({ message: 'eventId është i detyrueshëm' });
  }

  const event = events.find((e) => e.id === Number(eventId));
  if (!event) {
    return res.status(404).json({ message: 'Eventi nuk u gjet' });
  }
  if (new Date(`${event.data.slice(0, 10)}T${event.ora}`) < new Date()) {
    return res.status(400).json({ message: 'Eventi ka kaluar' });
  }

  const userId = isOrganizator(req) && req.body.userId ? req.body.userId : req.user.id;
  res.status(201).json(registrationService.create({ userId, eventId }));
};

exports.remove = (req, res) => {
  const id = Number(req.params.id);
  const registration = registrationService.findById(id);
  if (!registration) {
    return res.status(404).json({ message: 'Regjistrimi nuk u gjet' });
  }
  if (!isOrganizator(req) && registration.userId !== req.user.id) {
    return res.status(403).json({ message: 'Nuk ke leje për këtë veprim' });
  }
  registrationService.remove(id);
  res.status(204).send();
};