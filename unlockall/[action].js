// api/unlockall/[action].js
export default function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') return res.status(200).end();

    const { action } = req.query;
    global.peers = global.peers || {};

    if (action === 'send' && req.method === 'POST') {
        const { userId, payload } = req.body;
        if (!userId || !payload) return res.status(400).json({ error: 'missing data' });
        global.peers[userId] = { payload, timestamp: Date.now() };
        return res.json({ ok: true });
    }

    if (action === 'peers' && req.method === 'GET') {
        const { userId } = req.query;
        const result = {};
        for (const [id, data] of Object.entries(global.peers)) {
            if (id !== userId && Date.now() - data.timestamp < 60000) {
                result[id] = data.payload;
            }
        }
        return res.json(result);
    }

    if (action === 'leave' && req.method === 'POST') {
        const { userId } = req.body;
        delete global.peers[userId];
        return res.json({ ok: true });
    }

    return res.status(404).json({ error: 'unknown action' });
}
