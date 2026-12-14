import { Link, useParams } from 'react-router'; 
import Sentencja from './Sentencja.jsx'; 
 
function Szczegoly({ lista }) { 
  const { id } = useParams(); 
  const sentencja = lista.find((s) => s.id === Number(id)); 
 
  if (!sentencja) { 
    return <p className="blad">Nie ma sentencji o numerze {id}.</p>; 
  } 
 
  return ( 
    <section> 
      <Sentencja tekst={sentencja.tekst} autor={sentencja.autor} /> 
      <Link to="/">Wróć do listy</Link> 
    </section> 
  ); 
} 
 
export default Szczegoly; 