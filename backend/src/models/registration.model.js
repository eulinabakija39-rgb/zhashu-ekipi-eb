// Modeli i entitetit Registration (lidh një User me një Event)
// statusi: 'konfirmuar' | 'anuluar'
class Registration {
  constructor(id, userId, eventId, dataRegjistrimit = new Date().toISOString(), statusi = 'konfirmuar') {
    this.id = id;
    this.userId = Number(userId);
    this.eventId = Number(eventId);
    this.dataRegjistrimit = dataRegjistrimit;
    this.statusi = statusi;
  }
}

module.exports = Registration;
