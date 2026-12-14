// api/vexnet.js
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  global.cheaters = global.cheaters || {};

  // POST: anty-cheat zgłasza cheatera
  if (req.method === 'POST') {
    const { cheaterdetected, reason } = req.body;
    if (!cheaterdetected) return res.status(400).json({ error: 'Brak nicku' });
    global.cheaters[cheaterdetected] = {
      timestamp: Date.now(),
      reason: reason || 'suspicious movement'
    };
    return res.status(200).json({ ok: true });
  }

  // GET: kicker pyta, czy jest cheaterem
  if (req.method === 'GET') {
    const { check } = req.query;
    if (!check) return res.status(400).json({ error: 'Brak check' });
    const cheater = global.cheaters[check];
    // 👇 WAŻNE: wygasanie po 10 sekundach (nie 5 minut!)
    const TTL = 10000; // 10 sekund
    const isValid = cheater && (Date.now() - cheater.timestamp < TTL);
    return res.status(200).json({
      isCheater: isValid,
      reason: isValid ? cheater.reason : null
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
