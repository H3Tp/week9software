const { MongoClient } = require('mongodb');

const MONGO_URL = 'mongodb://127.0.0.1:27017';
const DB_NAME = 'mydb';

async function withDb(fn) {
  const client = new MongoClient(MONGO_URL);
  await client.connect();
  try {
    const db = client.db(DB_NAME);
    await fn(db);
  } finally {
    await client.close();
  }
}

const actions = {
  async add()    { await require('./add')(withDb); },
  async read()   { await require('./read')(withDb); },
  async update() { await require('./update')(withDb); },
  async remove() { await require('./remove')(withDb); },
};

const cmd = process.argv[2];
if (!actions[cmd]) {
  console.log('Usage: node App/app.js [add|read|update|remove]');
  process.exit(1);
}
actions[cmd]();
