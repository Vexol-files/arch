// api/shareskins.js
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  global.skinShares = global.skinShares || {};

  // GET /api/shareskins – zwraca WSZYSTKICH graczy naraz
  if (req.method === 'GET') {
    return res.status(200).json({ players: global.skinShares });
  }

  // POST /api/shareskins – przyjmuje skin.json od gracza
  if (req.method === 'POST') {
    const { username, payload } = req.body;
    if (!username || !payload || typeof payload !== 'object') {
      return res.status(400).json({ error: 'Brak username lub payloadu' });
    }
    global.skinShares[username] = {
      ...payload,
      lastUpdate: Math.floor(Date.now() / 1000)
    };
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
