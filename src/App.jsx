import ListaSentencji from './ListaSentencji.jsx'; 
import { sentencje } from './sentencje.js';
import Formularz from './Formularz.jsx';  
import { useState } from 'react';  

function App() {
  
  const [lista, setLista] = useState(sentencje); 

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