// Modeli i entitetit User
// roli: 'student' | 'organizator'
class User {
  constructor(id, emri, mbiemri, email, roli = 'student', fakulteti = '') {
    this.id = id;
    this.emri = emri;
    this.mbiemri = mbiemri;
    this.email = email;
    this.roli = roli;
    this.fakulteti = fakulteti;
  }
}

User.ROLET = ['student', 'organizator'];

module.exports = User;
