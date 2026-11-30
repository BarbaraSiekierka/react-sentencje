function Sentencja({ tekst, autor }) { 
  return ( 
    <article className="sentencja"> 
      <p>{tekst}</p> 
      {autor && <p className="autor">— {autor}</p>} 
    </article> 
  ); 
} 
 
export default Sentencja;