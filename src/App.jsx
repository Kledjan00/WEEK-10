import { Component } from 'react'
import { Container } from 'react-bootstrap'
import ElencoLibri from './componenti/ElencoLibri'
import AreaRecensioni from './componenti/AreaRecensioni'
import fantasy from './dati/fantasy.json'

// App è il genitore comune di ElencoLibri e AreaRecensioni (due componenti "fratelli").
// Per questo il libro selezionato sta nello stato di App (state lifting):
// scende ai figli con le props e risale con la funzione selezionaLibro.
class App extends Component {
  state = {
    selectedBookId: null, // asin del libro cliccato, null = nessun libro
  }

  selezionaLibro = (asin) => {
    this.setState({ selectedBookId: asin })
  }

  render() {
    return (
      <Container as="main" className="my-4">
        <div className="colonna-libri">
          <ElencoLibri
            books={fantasy}
            selectedBookId={this.state.selectedBookId}
            onSelect={this.selezionaLibro}
          />
        </div>
        <div className="colonna-recensioni">
          <AreaRecensioni bookId={this.state.selectedBookId} />
        </div>
      </Container>
    )
  }
}

export default App
