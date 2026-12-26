const db = require('../data/db');
const Registration = require('../models/registration.model');
const eventService = require('./event.service');
const HttpError = require('../utils/httpError');

const expand = (r) => {
  const user = db.users.find((u) => u.id === r.userId);
  let safeUser;
  if (user) {
    const { password, passwordHash, fjalekalimi, ...rest } = user;
    safeUser = rest;
  }
  return {
    ...r,
    event: eventService.findById(r.eventId),
    user: safeUser,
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
  if (existing) throw new HttpError(409, 'Je regjistruar tashmë në këtë event');

  const taken = db.registrations.filter(
    (r) => r.eventId === eventId && r.statusi === 'konfirmuar'
  ).length;
  if (taken >= event.kapaciteti) throw new HttpError(409, 'Eventi është i mbushur');

  const id = db.registrations.reduce((max, r) => Math.max(max, r.id), 0) + 1;
  const registration = new Registration(id, userId, eventId);
  db.registrations.push(registration);
  return expand(registration);
};

exports.remove = (id) => {
  const index = db.registrations.findIndex((r) => r.id === id);
  if (index === -1) return false;
  db.registrations.splice(index, 1);
  return true;
};