import { useEffect, useState } from 'react'; 
 
function SentencjaChwili({ lista }) { 
  const [licznik, setLicznik] = useState(0); 
 
  useEffect(() => { 
    const zegar = setInterval(() => { 
      setLicznik((l) => l + 1); 
    }, 3000); 
 
    return () => { 
      clearInterval(zegar); 
    }; 
  }, []); 
 
  if (lista.length === 0) { 
    return null; 
  } 
 
  const sentencja = lista[licznik % lista.length]; 
 
  return ( 
    <aside className="chwila"> 
      <h2>Sentencja chwili (zmiana nr {licznik})</h2> 
      <p>{sentencja.tekst}</p> 
    </aside> 
  ); 
} 
 
export default SentencjaChwili; 