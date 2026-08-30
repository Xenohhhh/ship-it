import express from 'express';
import os from 'os';

const app = express();
const PORT = process.env.PORT || 3000;
const VERSION = process.env.APP_VERSION || 'dev';

app.get('/', (req, res) => {
  res.json({
    message: 'Hey there! This is the Ship It API.',
    hostname: os.hostname(),
    version: VERSION,
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    hostname: os.hostname(),
    version: VERSION,
  });
});

app.get('/api/info', (req, res) => {
  res.json({
    hostname: os.hostname(),
    version: VERSION,
    uptime_seconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Ship It API (version ${VERSION}) listening on :${PORT}`);
});
