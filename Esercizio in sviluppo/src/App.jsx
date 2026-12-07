// App è il componente padre: importa i figli e gli passa i dati con le props
import { Container } from 'react-bootstrap'
import BarraNavigazione from './componenti/BarraNavigazione'
import Benvenuto from './componenti/Benvenuto'
import ListaLibri from './componenti/ListaLibri'
import PiePagina from './componenti/PiePagina'
import fantasy from './dati/fantasy.json'

const App = () => (
  <>
    <BarraNavigazione />

    <Container as="main" className="my-4">
      <Benvenuto />
      <ListaLibri books={fantasy} />
    </Container>

    <PiePagina />
  </>
)

export default App
