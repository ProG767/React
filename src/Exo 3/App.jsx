import { useSate } from "react";

function App() {
  const [name, setName] = useState("");
  const [trouver, setTrouver] = useState("");

  const users = [
    { id: 1, nom: "alice", age: 25 },
    { id: 2, nom: "Bob", age: 30 },
    { id: 3, nom: "Anna", age: 22 },
  ];

  const trouve = users.find(
    (u) => u.nom.toLowerCase() == trouver.toLowerCase(),
  );

  return (
    <>
      <Input value={name} onChange={setName} />
      {trouve ? (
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
