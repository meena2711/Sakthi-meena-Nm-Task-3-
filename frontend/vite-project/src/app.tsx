import { useEffect, useState } from "react";

type Person = {
  id: number;
  name: string;
  age: number;
  email: string;
};

function App() {
  const [people, setPeople] = useState<Person[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  // Fetch all people
  const fetchPeople = async () => {
    const res = await fetch("http://localhost:5000/api/people");
    const data = await res.json();
    setPeople(data);
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  // Add new person
  const addPerson = async () => {
    if (!name || !age || !email) return;

    await fetch("http://localhost:5000/api/people", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        age: Number(age),
        email,
      }),
    });

    setName("");
    setAge("");
    setEmail("");
    fetchPeople();
  };

  // Delete person
  const deletePerson = async (id: number) => {
    await fetch(`http://localhost:5000/api/people/${id}`, {
      method: "DELETE",
    });
    fetchPeople();
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>People CRUD App</h2>

      {/* Add Person Form */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={addPerson}>Add</button>
      </div>

      {/* People List */}
      <ul>
        {people.map((p) => (
          <li key={p.id}>
            {p.name} | {p.age} | {p.email}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => deletePerson(p.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;



