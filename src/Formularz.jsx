import { useState } from 'react'; 
 
function Formularz() { 
  const [tekst, setTekst] = useState(''); 
 
  return ( 
    <form> 
      <input 
        value={tekst} 
        onChange={(event) => setTekst(event.target.value)} 
        placeholder="Nowa sentencja" 
      /> 
      <p>Liczba znaków: {tekst.length}</p> 
    </form> 
  ); 
} 
 
export default Formularz; 