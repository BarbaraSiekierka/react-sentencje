import Sentencja from './Sentencja.jsx'; 
 
function ListaSentencji({ lista, onUsun }) { 
  return ( 
    <section> 
      <p>Liczba sentencji: {lista.length}</p> 
      {lista.map((s) => ( 
        <Sentencja 
          key={s.id} 
          tekst={s.tekst} 
          autor={s.autor} 
          onUsun={() => onUsun(s.id)} 
        /> 
      ))} 
    </section> 
  ); 
} 
 
export default ListaSentencji; 