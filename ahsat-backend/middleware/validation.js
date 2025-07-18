export function validateProduct(req, res, next) {
  const { name, category, price } = req.body;
  if (!name || !category || !price) {
    return res.status(400).json({ error: 'Champs requis manquants' });
  }
  next();
}
