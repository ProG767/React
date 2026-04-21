

function App(){
  const tab = ["pomme", "poire", "mangue"]
   return (
      <>
      {tab.map((fruit,i) => (<p key={i}>{fruit}</p>))}
      </>
   )
}


export default App