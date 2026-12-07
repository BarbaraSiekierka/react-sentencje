import { useContext, useState } from 'react'; 
import { MotywContext } from './MotywContext.js';  

function Sentencja({ tekst, autor, onUsun }) {
  
  const [ulubiona, setUlubiona] = useState(false);
  const motyw = useContext(MotywContext);  
  
  function przelacz() { 
    setUlubiona(!ulubiona); 
  } 
  
  return ( 
    <article className={`sentencja ${motyw}`}> 
      <p>{tekst}</p> 
      {autor && <p className="autor">— {autor}</p>}
      <button onClick={onUsun}>Usuń</button> 
      <button onClick={przelacz}> 
        {ulubiona ? '★ ulubiona' : '☆ dodaj do ulubionych'} 
      </button> 
    </article> 
  ); 
} 
 
export default Sentencja;