import {useState} from "react"

function App(){
  const [recherche, setRecherche] = useState("")

  const prenoms =["charle", "margot", "antoine", "fred", "marco", "polo"]
  
  const resultat = prenoms.filter(p =>
    p.toLowerCase().includes(recherche.toLowerCase()))
  

  

  return (
      <>
      <Input value = {recherche} onChange={setRecherche} label="recherche" />
      {/* direct dans l'app*/}
      {resultat.map((r,i)=>(
      <p key={i}>{r}</p>
    ))}
      </>
   )
}

function Input({label, value, onChange}) {
  return (
    <>
    <label>{label}</label>
    <input
    type ="text"
    value = {value}
    onChange = {(e)=> onChange(e.target.value)}
    />
    </>
  )
}

export default App