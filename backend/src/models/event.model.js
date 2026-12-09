// Modeli i entitetit Event
// kategoria: 'Konferencë' | 'Workshop' | 'Studentore' | 'Sportive' | 'Kulturore'
class Event {
  constructor({ id, titulli, pershkrimi, kategoria, data, ora, vendndodhja, kapaciteti, organizatorId }) {
    this.id = id;
    this.titulli = titulli;
    this.pershkrimi = pershkrimi;
    this.kategoria = kategoria;
    this.data = data; // 'YYYY-MM-DD'
    this.ora = ora; // 'HH:mm'
    this.vendndodhja = vendndodhja;
    this.kapaciteti = Number(kapaciteti);
    this.organizatorId = Number(organizatorId);
  }
}

Event.KATEGORITE = ['Konferencë', 'Workshop', 'Studentore', 'Sportive', 'Kulturore'];

module.exports = Event;
