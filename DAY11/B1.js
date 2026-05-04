const http = require('http');

const server = http.createServer((req, res) => {
  // Set common response headers
  res.setHeader('Content-Type', 'text/plain');

  // Route handling based on path
  if (req.url === '/data') {
    res.writeHead(200);
    res.end("this is data");
  } 
  else if (req.url === '/profile') {
    res.writeHead(200);
    res.end("this is profile");
  } 
  else {
    // Handle undefined paths (404 Not Found)
    res.writeHead(404);
    res.end("Path not found");
  }
});

// Start server on port 3000
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
