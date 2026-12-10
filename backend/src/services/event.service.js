// Service: logjika e të dhënave për Event.
// Çdo event kthehet i "pasuruar" me numrin e të regjistruarve dhe vendet e lira.
const db = require('../data/db');
const Event = require('../models/event.model');
const njoftimet = require('./notification.service');

const countRegistered = (eventId) =>
  db.registrations.filter((r) => r.eventId === eventId && r.statusi === 'konfirmuar').length;

const withStats = (event) => {
  const regjistruar = countRegistered(event.id);
  return { ...event, regjistruar, vendeTeLira: Math.max(event.kapaciteti - regjistruar, 0) };
};

exports.countRegistered = countRegistered;

exports.findAll = ({ q, kategoria, organizatorId } = {}) => {
  let result = db.events;
  if (kategoria) result = result.filter((e) => e.kategoria === kategoria);
  if (organizatorId) result = result.filter((e) => e.organizatorId === Number(organizatorId));
  if (q) {
    const term = q.toLowerCase();
    result = result.filter(
      (e) => e.titulli.toLowerCase().includes(term) || e.pershkrimi.toLowerCase().includes(term)
    );
  }
  return [...result].sort((a, b) => `${a.data} ${a.ora}`.localeCompare(`${b.data} ${b.ora}`)).map(withStats);
};

exports.findById = (id) => {
  const event = db.events.find((e) => e.id === id);
  return event ? withStats(event) : undefined;
};

exports.create = (data) => {
  const event = new Event({ ...data, id: db.nextId.events++ });
  db.events.push(event);
  return withStats(event);
};

exports.update = (id, data) => {
  const index = db.events.findIndex((e) => e.id === id);
  if (index === -1) return undefined;
  const vjeter = db.events[index];
  const iRi = new Event({ ...vjeter, ...data, id });
  db.events[index] = iRi;

  if (vjeter.data !== iRi.data || vjeter.ora !== iRi.ora) {
    db.registrations
      .filter((r) => r.eventId === id && r.statusi === 'konfirmuar')
      .forEach((r) =>
        njoftimet.shto(r.userId, `Orari i "${iRi.titulli}" u ndryshua: ${iRi.data} në ${iRi.ora}.`)
      );
  }
  return withStats(iRi);
};


exports.remove = (id) => {
  const index = db.events.findIndex((e) => e.id === id);
  if (index === -1) return false;
  db.events.splice(index, 1);
  for (let i = db.registrations.length - 1; i >= 0; i--) {
    if (db.registrations[i].eventId === id) db.registrations.splice(i, 1);
  }
  return true;
};
