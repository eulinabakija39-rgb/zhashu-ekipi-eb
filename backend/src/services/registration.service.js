// Service: logjika e të dhënave për Registration.
// Këtu zbatohen rregullat e biznesit: kapaciteti dhe regjistrimi i dyfishtë.
const db = require('../data/db');
const Registration = require('../models/registration.model');
const eventService = require('./event.service');
const HttpError = require('../utils/httpError');

// Kthen regjistrimin së bashku me eventin dhe përdoruesin përkatës
const expand = (r) => {
  const user = db.users.find((u) => u.id === r.userId);
  return {
    ...r,
    event: eventService.findById(r.eventId),
    user: user ? { ...user } : undefined,
  };
};

exports.findAll = ({ userId, eventId } = {}) => {
  let result = db.registrations;
  if (userId) result = result.filter((r) => r.userId === Number(userId));
  if (eventId) result = result.filter((r) => r.eventId === Number(eventId));
  return result.map(expand);
};

exports.findById = (id) => {
  const r = db.registrations.find((x) => x.id === id);
  return r ? expand(r) : undefined;
};

exports.create = ({ userId, eventId }) => {
  userId = Number(userId);
  eventId = Number(eventId);

  if (!db.users.some((u) => u.id === userId)) throw new HttpError(404, 'Përdoruesi nuk u gjet');
  const event = eventService.findById(eventId);
  if (!event) throw new HttpError(404, 'Eventi nuk u gjet');

  const existing = db.registrations.find(
    (r) => r.userId === userId && r.eventId === eventId && r.statusi === 'konfirmuar'
  );
  if (existing) throw new HttpError(409, 'Përdoruesi është regjistruar tashmë në këtë event');
  if (event.vendeTeLira <= 0) throw new HttpError(409, 'Eventi ka arritur kapacitetin maksimal');

  const registration = new Registration(db.nextId.registrations++, userId, eventId);
  db.registrations.push(registration);
  return expand(registration);
};

exports.remove = (id) => {
  const index = db.registrations.findIndex((r) => r.id === id);
  if (index === -1) return false;
  db.registrations.splice(index, 1);
  return true;
};
