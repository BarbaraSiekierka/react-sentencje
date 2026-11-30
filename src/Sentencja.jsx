import { useState } from 'react'; 

function Sentencja({ tekst, autor }) {
  
  const [ulubiona, setUlubiona] = useState(false); 
  
  function przelacz() { 
    setUlubiona(!ulubiona); 
  } 
  
  return ( 
    <article className="sentencja"> 
      <p>{tekst}</p> 
      {autor && <p className="autor">— {autor}</p>}
      <button onClick={przelacz}> 
        {ulubiona ? '★ ulubiona' : '☆ dodaj do ulubionych'} 
      </button> 
    </article> 
  ); 
} 
 
export default Sentencja;