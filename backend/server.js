const express = require("express");
const { open } = require("sqlite");
const sqlite3 = require("sqlite3");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let db;

const initialize = async () => {
  try {
    db = await open({
      filename: path.join(__dirname, "todo.db"),
      driver: sqlite3.Database,
    });

    app.listen(3001, () => {
      console.log("Server is running on port 3000");
    });
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

initialize();


// ✅ CREATE (POST)
app.post("/todos", async (req, res) => {
  try {
    const { subject, status } = req.body;

    const result = await db.run(
      "INSERT INTO todos (subject, status) VALUES (?, ?)",
      [subject, status]
    );

    res.status(201).send({
      id: result.lastID,
      subject,
      status,
    });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});


// ✅ READ ALL (GET)
app.get("/todos", async (req, res) => {
  try {
    const todos = await db.all("SELECT * FROM todos");
    res.send(todos);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});


// ✅ READ ONE (GET by ID)
app.get("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await db.get(
      "SELECT * FROM todos WHERE id = ?",
      [id]
    );

    if (!todo) {
      return res.status(404).send({ message: "Todo not found" });
    }

    res.send(todo);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});


// ✅ DELETE
app.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.run(
      "DELETE FROM todos WHERE id = ?",
      [id]
    );

    if (result.changes === 0) {
      return res.status(404).send({ message: "Todo not found" });
    }

    res.send({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});
