import ListaSentencji from './ListaSentencji.jsx'; 
import Formularz from './Formularz.jsx';  
import { useEffect, useState } from 'react';  

function App() {
  
  const [lista, setLista] = useState([]);

  useEffect(() => {
    async function wczytaj() { 
      const odpowiedz = await fetch('/sentencje.json'); 
      const dane = await odpowiedz.json(); 
      setLista(dane); 
    }

    wczytaj(); 
  }, []); 
 

  function dodaj(tekst) { 
    const nowa = { id: Date.now(), tekst: tekst }; 
    setLista([nowa, ...lista]);
  }

  function usun(id) { 
    setLista(lista.filter((s) => s.id !== id)); 
  }

  return ( 
    <main> 
      <h1>Sentencje</h1>
      <Formularz onDodaj={dodaj} /> 
      <ListaSentencji lista={lista} onUsun={usun} />  
    </main> 
  ); 
}

export default App; 