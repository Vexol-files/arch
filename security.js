// api/security.js
export function blockBrowsers(req, res) {
    const userAgent = req.headers['user-agent'] || '';
    
    // Lista słów kluczowych charakterystycznych dla przeglądarek
    const browserKeywords = [
        'Mozilla', 'Chrome', 'Safari', 'Firefox', 'Edg', 'Opera', 'OPR', 'Trident', 'MSIE'
    ];
    
    // Sprawdzamy, czy User-Agent zawiera któreś z tych słów
    const isBrowser = browserKeywords.some(keyword => 
        userAgent.includes(keyword)
    );

    if (isBrowser) {
        // Jeśli to przeglądarka -> blokujemy i pokazujemy stronę błędu
        res.setHeader('Content-Type', 'text/html');
        res.status(403).send(`
            <!DOCTYPE html>
            <html>
            <head><meta http-equiv="refresh" content="0; url=/content-unavailable.html" /></head>
            <body>Redirecting...</body>
            </html>
        `);
        return false; // Sygnał: przerwij działanie API
    }
    
    // Jeśli to nie przeglądarka (np. executor, curl, bot) -> wpuszczamy
    return true; 
}
