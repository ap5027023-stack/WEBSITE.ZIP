// src/server.ts
// Entry point — loads env vars and starts the HTTP server.
// No business logic here; this is the process bootstrap only.

import 'dotenv/config';
import app from './app';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Bibliotheca backend listening on port ${PORT}`);
});
