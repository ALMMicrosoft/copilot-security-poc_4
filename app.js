const express = require('express');
const sqlite3 = require('sqlite3').verbose();
// Intentional hardcoded secret for POC
const AWS_SECRET = "AKIAIOSFODNN7EXAMPLE";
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
//added code on branch pr-sql-injection
app.get('/user', (req, res) => {

  const id = req.query.id;

  const query = "SELECT * FROM users WHERE id = " + id;

  db.all(query, [], (err, rows) => {
    res.json(rows);
  });
  
});