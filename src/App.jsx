import { useState } from "react";

function App() {
  const [trouver, setTrouver] = useState("");

  const users = [
    { id: 1, nom: "Alice", age: 25 },
    { id: 2, nom: "Bob", age: 30 },
    { id: 3, nom: "Anna", age: 22 },
    { id: 1, nom: "Mama", age: 25 },
    { id: 2, nom: "Nono", age: 30 },
    { id: 3, nom: "Lolo", age: 22 },
    { id: 1, nom: "Riri", age: 25 },
    { id: 2, nom: "Biob", age: 30 },
    { id: 3, nom: "Ranna", age: 22 },
    { id: 1, nom: "Mirama", age: 25 },
    { id: 2, nom: "Namono", age: 30 },
    { id: 3, nom: "Ligolo", age: 22 },
  ];

  const trouve = users.filter((u) =>
    u.nom.toLowerCase().includes(trouver.toLowerCase()),
  );

  return (
    <>
      <Input value={trouver} onChange={setTrouver} />
      {trouver === "" ? (
        users.map((t) => <p key={t.id}>{t.nom}</p>)
      ) : trouver ? (
        <p>
          {trouve.nom} - {trouve.age} ans
        </p>
      ) : (
        <p>Aucun utilisateur trouvé</p>
      )}
    </>
  );
}

function Input({ value, onChange }) {
  return (
    <>
      <label>trouver </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </>
  );
}

export default App;
