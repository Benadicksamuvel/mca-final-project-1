export default function handler(req, res) {
  res.status(200).json({ ok: true, app: 'Book Inventory', mode: 'demo', database: 'not-connected' });
}
