// Middleware qendror për gabimet (HttpError nga service-et ose gabime të papritura)
module.exports = (err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ message: status >= 500 ? 'Gabim në server' : err.message });
};
