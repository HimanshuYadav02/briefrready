const app = require('./app');
const env = require('./config/env');
const { connectDB } = require('./config/db');

async function start() {
  await connectDB();
  app.listen(env.port, () => {
    console.log(`[BriefReady] Express server listening on http://localhost:${env.port}`);
  });
}

start();
