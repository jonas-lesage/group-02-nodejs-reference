// Reference app of scenario 4 (group-02-netlify-clone#155). The platform runs it with `npm start` in a container
// with a read-only root and a read-only /app; only /tmp is writable (isolation.md §5). It writes nothing to disk.
const express = require('express');

// The platform sets PORT=3000 (hotspot H21) and dials the container by name, so listen on every interface,
// not only 127.0.0.1, or the readiness check and Caddy cannot reach the app.
const port = Number(process.env.PORT) || 3000;
const host = '0.0.0.0';
const startedAt = new Date().toISOString();

const app = express();
app.disable('x-powered-by');

app.get('/', (request, response) => {
  response.type('html').send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Hello from Node.js</title>
  </head>
  <body>
    <h1>Hello from Node.js!</h1>
    <p>Answered by process ${process.pid} on port ${port}, running since ${startedAt}.</p>
  </body>
</html>
`);
});

// What only a running process can answer: its own environment and start time. GREETING is a variable of the
// project (group-02-netlify-clone#183, AC-05): null when the project does not set it.
app.get('/api/info', (request, response) => {
  response.json({
    runtime: 'node',
    node: process.version,
    port,
    environment: process.env.NODE_ENV ?? null,
    greeting: process.env.GREETING ?? null,
    pid: process.pid,
    startedAt,
  });
});

const server = app.listen(port, host, () => {
  console.log(`Listening on http://${host}:${port}`);
});

// docker stop sends SIGTERM: finish the requests in flight, then exit
process.on('SIGTERM', () => {
  console.log('SIGTERM received, closing the server');
  server.close(() => process.exit(0));
});
