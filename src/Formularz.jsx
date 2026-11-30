import { useState } from 'react'; 
 
function Formularz({ onDodaj }) { 
  const [tekst, setTekst] = useState(''); 
 
  function wyslij(event) { 
    event.preventDefault(); 
    onDodaj(tekst); 
    setTekst(''); 
  } 
 
  return ( 
    <form onSubmit={wyslij}> 
      <input 
        value={tekst} 
        onChange={(event) => setTekst(event.target.value)} 
        placeholder="Nowa sentencja" 
      /> 
      <button type="submit" disabled={tekst.trim() === ''}>Dodaj</button> 
      <p>Liczba znaków: {tekst.length}</p> 
    </form> 
  ); 
} 
 
export default Formularz; 