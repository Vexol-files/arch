// api/security.js
export function verifyClient(req, res) {
    const userAgent = req.headers['user-agent'] || '';
    
    // Sprawdzamy, czy to Roblox
    const isRoblox = userAgent.includes('RobloxGameCloud') || userAgent.includes('RobloxStudio');

    if (!isRoblox) {
        // Jeśli to nie Roblox, wyświetlamy stronę błędu (lub zwracamy 403)
        // W Vercelu musisz odesłać HTML lub przekierować
        res.setHeader('Content-Type', 'text/html');
        res.status(403).send(`
            <!DOCTYPE html>
            <html>
            <head><meta http-equiv="refresh" content="0; url=/content-unavailable.html" /></head>
            <body>Redirecting...</body>
            </html>
        `);
        return false; // Zwracamy false, żeby endpoint wiedział, że ma przerwać działanie
    }
    return true; // Wpuszczamy Robloxa
}
