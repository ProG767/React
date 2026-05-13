import { useEffect, useState } from "react";
import "./App.css";

function Input({ label, value, onChange }) {
  return (
    <div>
      <label>{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label>{label}</label>
      <select
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">--</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function App() {
  const [nom, setNom] = useState("");
  const [jour, setJour] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("")
      .then((rest) => rest.json())
      .then((date) => setUsers(data))
      .catch((err) => consol.log(err));
  }, []);

  

  const jours = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div>
      <Input label="nom" value={nom} onChange={setNom} />
      <Select label="jour" value={jour} onChange={setJour} options={jours} />
    </div>
  );
}
