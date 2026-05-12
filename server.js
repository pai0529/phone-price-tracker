const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const db = new sqlite3.Database("./phones.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS phones (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT,
      name TEXT,
      price INTEGER
    )
  `);
});

app.get("/api/phones", (req, res) => {
  db.all("SELECT * FROM phones ORDER BY date DESC", [], (err, rows) => {
    if (err) {
      res.status(500).json(err);
      return;
    }
    res.json(rows);
  });
});

app.post("/api/phones", (req, res) => {
  const { date, name, price } = req.body;

  db.run(
    "INSERT INTO phones (date, name, price) VALUES (?, ?, ?)",
    [date, name, price],
    function (err) {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        id: this.lastID,
        message: "新增成功"
      });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});