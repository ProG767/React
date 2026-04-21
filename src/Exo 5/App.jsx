import { useState } from "react";

function App() {
  const [joueurs, setJoueurs] = useState(
    Array.from({ length: 4 }, (_, i) => ({
      id: i + 1,
      nom: ["Alice", "Bob", "Anna", "Marc"][i],
      score: 0,
    })),
  );

  const scoreRandom = () => {
    setJoueurs(
      joueurs.map((j) => ({
        ...j,
        score: j.score + Math.floor(Math.random() * 11),
      })),
    );
  };

  const triCroissant = () => {
    const copie = [...joueurs];
    copie.sort((a, b) => a.score - b.score);
    setJoueurs(copie);
  };

  const supprimer = (id) => {
    setJoueurs(joueurs.filter((j) => j.id !== id));
  };

  return (
    <>
      {/* boutons */}
      <button onClick={triCroissant}>score croissant </button>
      <button onClick={scoreRandom}>random</button>

      {/* affichage de la liste */}
      {joueurs.map((j, i) => (
        <p key={i}>
          {j.nom} - {j.score} points
          <button onClick={() => supprimer(j.id)}>Supprimer</button>{" "}
        </p>
      ))}
    </>
  );
}

export default App;
