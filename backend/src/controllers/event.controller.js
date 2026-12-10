// Controller: merr kërkesën HTTP, validon, thërret service-in dhe kthen përgjigjen
const eventService = require('../services/event.service');
const userService = require('../services/user.service');
const Event = require('../models/event.model');

const FUSHAT = ['titulli', 'pershkrimi', 'kategoria', 'data', 'ora', 'vendndodhja', 'kapaciteti', 'organizatorId'];

// Kthen mesazhin e gabimit ose null nëse të dhënat janë valide
const validate = (body, partial = false) => {
  const missing = FUSHAT.filter((f) => body[f] === undefined || body[f] === '');
  if (!partial && missing.length) return `Mungojnë fushat: ${missing.join(', ')}`;
  if (body.kategoria !== undefined && !Event.KATEGORITE.includes(body.kategoria)) {
    return `Kategoria duhet të jetë: ${Event.KATEGORITE.join(', ')}`;
  }
  if (body.kapaciteti !== undefined && !(Number(body.kapaciteti) > 0)) {
    return 'Kapaciteti duhet të jetë numër pozitiv';
  }
  if (body.data !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(body.data)) {
    return 'Data duhet të jetë në formatin YYYY-MM-DD';
  }
  if (body.ora !== undefined && !/^\d{2}:\d{2}$/.test(body.ora)) {
    return 'Ora duhet të jetë në formatin HH:mm';
  }
  if (body.organizatorId !== undefined) {
    const org = userService.findById(Number(body.organizatorId));
    if (!org || org.roli !== 'organizator') return 'Organizatori nuk është valid';
  }
  return null;
};

const pick = (body) =>
  Object.fromEntries(FUSHAT.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

exports.getAll = (req, res) => {
  const { q, kategoria, organizatorId } = req.query;
  res.json(eventService.findAll({ q, kategoria, organizatorId }));
};

exports.getCategories = (req, res) => {
  res.json(Event.KATEGORITE);
};

exports.getById = (req, res) => {
  const event = eventService.findById(Number(req.params.id));
  if (!event) return res.status(404).json({ message: 'Eventi nuk u gjet' });
  res.json(event);
};

exports.create = (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ message: error });
  res.status(201).json(eventService.create(pick(req.body)));
};

exports.update = (req, res) => {
  const id = Number(req.params.id);
  const error = validate(req.body, true);
  if (error) return res.status(400).json({ message: error });

  const current = eventService.findById(id);
  if (!current) return res.status(404).json({ message: 'Eventi nuk u gjet' });
  if (req.body.kapaciteti !== undefined && Number(req.body.kapaciteti) < current.regjistruar) {
    return res
      .status(400)
      .json({ message: `Kapaciteti nuk mund të jetë më i vogël se ${current.regjistruar} (të regjistruar)` });
  }
  res.json(eventService.update(id, pick(req.body)));
};

exports.remove = (req, res) => {
  if (!eventService.remove(Number(req.params.id))) {
    return res.status(404).json({ message: 'Eventi nuk u gjet' });
  }
  res.status(204).send();
};
