
const http = require('http');


/**
 * req = IP, Podatke iz forme, gde korisnik dolazi (/kontakt), ko mu je origin (google.com)
 * res = odgovor koji mi saljemo nazad
 *
 */
const server = http.createServer( (req, res) => {

    res.setHeader('Content-Type', 'text/plain');

    // Ako korisnik dodje na stranicu "/kontakt" -> redirect (prosledimo) "/"
    // Status code?

    if(req.url === '/') {
        res.statusCode = 200;
        res.end("Dobrodosli na Glavnu!");
    }
    else if(req.url === '/kontakt') {
        res.statusCode = 303;
        res.setHeader('Location', '/');
        res.end();
    }
    else {
        res.statusCode = 404;
        res.end("Ova stranica ne postoji!");
    }


} );

server.listen(3000);

console.log("Server running at: http://localhost:3000/");


/**
 *
 * Port - Vrata vaseg interneta
 * 1 - 9999
 *
 * Port (vrata) 1: Primamo podatke iz Googla
 * Port (vrata) 2: Saljemo podatke ka Microsoftu
 * Port (vrata) 3000: Saljemo i primamo podatke za nas server
 *
 * 1024
 * 443, 80
 *
 * 3000 -> 45234
 *
 */