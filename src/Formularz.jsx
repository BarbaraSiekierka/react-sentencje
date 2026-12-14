import { useRef, useState } from 'react'; 
 
function Formularz({ onDodaj }) { 
  const [tekst, setTekst] = useState(''); 
  const poleRef = useRef(null); 
 
  function wyslij(event) { 
    event.preventDefault(); 
    onDodaj(tekst); 
    setTekst(''); 
    poleRef.current.focus(); 
  } 
 
  return ( 
    <form onSubmit={wyslij}> 
      <input 
        ref={poleRef} 
        value={tekst} 
        onChange={(event) => setTekst(event.target.value)} 
        placeholder="Nowa sentencja" 
      /> 
      <button type="submit">Dodaj</button> 
      <p>Liczba znaków: {tekst.length}</p> 
    </form> 
  ); 
} 
 
export default Formularz; 