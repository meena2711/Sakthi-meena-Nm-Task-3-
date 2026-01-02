const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const dataPath = path.join(__dirname, "people.json");

/* ---------------- ROOT ROUTE ---------------- */
app.get("/", (req, res) => {
  res.send("People CRUD Backend is running 🚀");
});

/* ---------------- GET ALL PEOPLE ---------------- */
app.get("/api/people", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
  res.json(data);
});

/* ---------------- POST NEW PERSON ---------------- */
app.post("/api/people", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

  // Basic validation
  if (!req.body.name || !req.body.age || !req.body.email) {
    return res.status(400).json({ message: "Name, age and email are required" });
  }

  // Safe auto-increment ID
  const newId = data.length > 0 ? Math.max(...data.map(p => p.id)) + 1 : 1;

  const newPerson = {
    id: newId,
    name: req.body.name,
    age: req.body.age,
    email: req.body.email
  };

  data.push(newPerson);
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

  res.status(201).json(newPerson);
});

/* ---------------- UPDATE PERSON ---------------- */
app.put("/api/people/:id", (req, res) => {
  const data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
  const id = parseInt(req.params.id);

  const person = data.find(p => p.id === id);
  if (!person) {
    return res.status(404).json({ message: "Person not found" });
  }

  person.name = req.body.name;
  person.age = req.body.age;
  person.email = req.body.email;

  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  res.json(person);
});

/* ---------------- DELETE PERSON ---------------- */
app.delete("/api/people/:id", (req, res) => {
  let data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
  const id = parseInt(req.params.id);

  data = data.filter(p => p.id !== id);
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

  res.json({ message: "Person deleted successfully" });
});

/* ---------------- SERVER ---------------- */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


