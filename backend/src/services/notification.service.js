const njoftimet = [];

exports.shto = (userId, mesazhi) => {
  njoftimet.push({ id: njoftimet.length + 1, userId, mesazhi, data: new Date().toISOString() });
};

exports.perPerdoruesin = (userId) => njoftimet.filter((n) => n.userId === userId).reverse();