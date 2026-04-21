import { useState } from "react";
import "./App.css";

function Button({ text, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ backgroundColor: "beige", color: "black" }}
    >
      {text}
    </button>
  );
}

function Checkbox({ onChange }) {
  return <input type="checkbox" onChange={(e) => onChange(e.target.checked)} />;
}

function App() {
  const [compte, setCompte] = useState(0);
  const [checked, setChecked] = useState(false);
  const [list, setList] = useState([
    "toto",
    "lola",
    "mimi",
    "nana",
    "riri",
    "bibi",
  ]);

  const incrementer = () => {
    setCompte(compte + 1);
  };

  const reinitialiser = () => {
    setCompte(0);
  };

  return (
    <>
      <>
        {list
          .reduce((acc, item, i) => {
            if (i % 3 === 0) acc.push([]); // nouvelle ligne tous les 3
            acc[acc.length - 1].push(item); // ajoute dans la ligne
            return acc;
          }, [])
          .map((ligne, i) => (
            <div key={i}>
              {ligne.map((nom, j) => (
                <span key={j}>{nom} </span>
              ))}
            </div>
          ))}
      </>
      <p>{compte}</p>
      <Button text="valider" disabled={!checked} onClick={incrementer} />
      <Button text="annuler" onClick={reinitialiser} />
      <Checkbox onChange={setChecked} />
    </>
  );
}

export default App;
