const mongodb = require("mongodb");

const MongoClient = mongodb.MongoClient;
// Connection string comes from backend/.env (loaded via node --env-file)
const mongoDbUrl = process.env.MONGODB_URI;
if (!mongoDbUrl) {
  throw new Error("MONGODB_URI is not set. Create backend/.env from backend/.env.example.");
}

let _db;

const initDb = (callback) => {
  if (_db) {
    console.log("Database is already initialized!");
    return callback(null, _db);
  }
  MongoClient.connect(mongoDbUrl)
    .then((client) => {
      _db = client;
      callback(null, _db);
    })
    .catch((err) => {
      callback(err);
    });
};

const getDb = () => {
  if (!_db) {
    throw Error("Database not initialized");
  }
  return _db;
};

module.exports = {
  initDb,
  getDb,
};
