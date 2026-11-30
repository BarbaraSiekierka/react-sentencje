import ListaSentencji from './ListaSentencji.jsx'; 
import { sentencje } from './sentencje.js'; 

function App() { 
  return ( 
    <main> 
      <h1>Sentencje</h1> 
      <ListaSentencji lista={sentencje} />  
    </main> 
  ); 
}

export default App; 