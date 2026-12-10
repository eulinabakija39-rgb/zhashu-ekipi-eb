// "Databaza" në memorie me të dhëna fillestare (seed).
// Më vonë mund të zëvendësohet me një databazë të vërtetë pa ndryshuar controller-at.
const User = require('../models/user.model');
const Event = require('../models/event.model');
const Registration = require('../models/registration.model');

const users = [
  new User(1, 'Arta', 'Krasniqi', 'arta.krasniqi@universum-ks.org', 'student', 'Shkenca Kompjuterike'),
  new User(2, 'Eulina', 'Bakija', 'eulina.bakija@universum-ks.org', 'organizator', 'Shkenca Kompjuterike'),
  new User(3, 'Valeze', 'Vranovci', 'valeze.vranovci@universum-ks.org', 'organizator', 'Menaxhment'),
  new User(4, 'Driton', 'Gashi', 'driton.gashi@universum-ks.org', 'student', 'Juridik'),
  new User(5, 'Blerta', 'Hoxha', 'blerta.hoxha@universum-ks.org', 'student', 'Arkitekturë'),
];

const events = [
  new Event({ id: 1, titulli: 'Future of Artificial Intelligence', pershkrimi: 'Ekspertë dhe studentë diskutojnë ndikimin e AI në të ardhmen.', kategoria: 'Konferencë', data: '2026-12-12', ora: '10:00', vendndodhja: 'Amfiteatri kryesor', kapaciteti: 120, organizatorId: 2 }),
  new Event({ id: 2, titulli: 'UI/UX Design Workshop', pershkrimi: 'Mëso bazat e dizajnit të përvojës dhe ndërfaqeve digjitale.', kategoria: 'Workshop', data: '2026-12-15', ora: '11:00', vendndodhja: 'Laboratori 204', kapaciteti: 40, organizatorId: 2 }),
  new Event({ id: 3, titulli: 'Student Networking Day', pershkrimi: 'Krijo lidhje të reja dhe njihu me komunitetin studentor.', kategoria: 'Studentore', data: '2026-12-18', ora: '13:00', vendndodhja: 'Oborri universitar', kapaciteti: 100, organizatorId: 3 }),
];

const registrations = [
  new Registration(1, 1, 1, '2026-12-01T09:15:00.000Z'),
  new Registration(2, 1, 3, '2026-12-03T14:40:00.000Z'),
  new Registration(3, 4, 1, '2026-12-02T10:05:00.000Z'),
  new Registration(4, 5, 2, '2026-12-04T08:30:00.000Z'),
  new Registration(5, 4, 3, '2026-12-05T16:20:00.000Z'),
];

const nextId = { users: 6, events: 4, registrations: 6 };

module.exports = { users, events, registrations, nextId };
