import { useState } from "react";

function initial() {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    nom: `User${i + 1}`,
    age: 20 + (i % 15),
  }));
}

function App() {
  const [trouver, setTrouver] = useState("");
  const [users, setUsers] = useState(initial);

  const trouve = users.filter((u) =>
    u.nom.toLowerCase().includes(trouver.toLowerCase()),
  );

  const ajout = () => {
    setUsers([
      ...users,
      {
        id: users.length + 1,
        nom: trouver,
        age: Math.floor(Math.random() * 50) + 18,
      },
    ]);
  };

  //const find = users.filter()

  const tri = () => {
    const copie = [...users];
    copie.sort((a, b) => b.age - a.age);
    setUsers(copie);
  };

  const sup = (id) => {
    setUsers(users.filter((s) => s.id !== id));
  };

  return (
    <>
      <Input value={trouver} onChange={setTrouver} />
      <Button label="Déroissant" onClick={tri} text="tri" />
      <Button text="ajout" onClick={ajout} />
      {trouver === "" ? (
        users.map((t) => (
          <p key={t.id}>
            {t.nom} - {t.age}
            <Button
              text="sup"
              onClick={() => {
                sup(t.id);
              }}
            />
          </p>
        ))
      ) : trouve.length > 0 ? (
        trouve.map((t) => (
          <p key={t.id}>
            {" "}
            {t.nom} - {t.age} ans
            <Button
              text="sup"
              onClick={() => {
                sup(t.id);
              }}
            />
          </p>
        ))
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

function Button({ label, onClick, text }) {
  return (
    <>
      <label>{label}</label>
      <button onClick={onClick} style={{ fontSize: 20 }}>
        {text}
      </button>
    </>
  );
}

export default App;
