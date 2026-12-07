import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router'; 
import Formularz from './Formularz.jsx';
import ListaSentencji from './ListaSentencji.jsx';   
import SentencjaChwili from './SentencjaChwili.jsx';


function App() {
  
  const [lista, setLista] = useState([]);
  const [status, setStatus] = useState('wczytywanie'); 

  useEffect(() => { 
    async function wczytaj() { 
      try { 
        const odpowiedz = await fetch('/sentencje.json'); 
        const dane = await odpowiedz.json(); 
        setLista(dane); 
        setStatus('gotowe'); 
      } catch (blad) { 
        console.error(blad); 
        setStatus('blad'); 
      } 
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
       <nav> 
        <Link to="/">Sentencje</Link> 
        <Link to="/dodaj">Dodaj</Link> 
        <Link to="/chwila">Sentencja chwili</Link> 
      </nav>
      {status === 'wczytywanie' && <p>Wczytywanie…</p>} 
      {status === 'blad' && <p className="blad">Nie udało się wczytać sentencji.</p>} 
       {status === 'gotowe' && ( 
        <Routes> 
          <Route path="/" element={<ListaSentencji lista={lista} onUsun={usun} />} /> 
          <Route path="/dodaj" element={<Formularz onDodaj={dodaj} />} /> 
          <Route path="/chwila" element={<SentencjaChwili lista={lista} />} /> 
        </Routes> 
      )}  
    </main> 
  ); 
}

export default App; 