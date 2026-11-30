import ListaSentencji from './ListaSentencji.jsx'; 
import { sentencje } from './sentencje.js';
import Formularz from './Formularz.jsx';  

function App() { 
  return ( 
    <main> 
      <h1>Sentencje</h1>
      <Formularz />  
      <ListaSentencji lista={sentencje} />  
    </main> 
  ); 
}

export default App; 