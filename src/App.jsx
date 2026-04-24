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

export default function App() {
  const [nom, setNom] = useState("");

  return (
    <div>
      <Input label="nom" value={nom} onChange={setNom} />
    </div>
  );
}
