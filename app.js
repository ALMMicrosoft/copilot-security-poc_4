const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(express.json());

const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run("CREATE TABLE users (id INT, name TEXT)");
  db.run("INSERT INTO users VALUES (1, 'admin')");
});

app.get('/', (req, res) => {
  res.send('Security POC App');
});

app.listen(3000, () => {
  console.log('Running on 3000');
});