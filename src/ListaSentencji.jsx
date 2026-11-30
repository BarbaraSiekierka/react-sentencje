import Sentencja from './Sentencja.jsx'; 
 
function ListaSentencji({ lista }) { 
  return ( 
    <section> 
      <p>Liczba sentencji: {lista.length}</p> 
      {lista.map((s) => ( 
        <Sentencja key={s.id} tekst={s.tekst} autor={s.autor} /> 
      ))} 
    </section> 
  ); 
} 
 
export default ListaSentencji; 