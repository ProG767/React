import { useState } from "react";

function Input({ value, onChange }) {
  return (
    <>
      <label>Trouver : </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </>
  );
}

function App() {
  const [trouver, setTrouver] = useState("");
  const [liste, setListe] = useState([
    { id: 1, nom: "Alice", age: 25 },
    { id: 2, nom: "Bob", age: 30 },
    { id: 3, nom: "Anna", age: 22 },
    { id: 4, nom: "Marc", age: 28 },
  ]);

  const trouve = liste.find(
    (u) => u.nom.toLowerCase() === trouver.toLowerCase(),
  );

  const triCroissant = () => {
    const copie = [...liste];
    copie.sort((a, b) => a.age - b.age);
    setListe(copie);
  };

  const triDecroissant = () => {
    const copie = [...liste];
    copie.sort((a, b) => b.age - a.age);
    setListe(copie);
  };

  const triAlpha = () => {
    const copie = [...liste];
    copie.sort((a, b) => a.nom.localeCompare(b.nom));
    setListe(copie);
  };

  return (
    <>
      <Input value={trouver} onChange={setTrouver} />

      {/* recherche avec find */}
      {trouve ? (
        <p>
          {trouve.nom} - {trouve.age} ans
        </p>
      ) : (
        <p>Aucun utilisateur trouvé</p>
      )}

      {/* boutons de tri */}
      <button onClick={triCroissant}>Âge croissant</button>
      <button onClick={triDecroissant}>Âge décroissant</button>
      <button onClick={triAlpha}>A → Z</button>

      {/* affichage de la liste */}
      {liste.map((u, i) => (
        <p key={i}>
          {u.nom} - {u.age} ans
        </p>
      ))}
    </>
  );
}

export default App;
