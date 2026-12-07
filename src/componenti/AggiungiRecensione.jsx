import { Component } from 'react'
import { Button, Form } from 'react-bootstrap'
import { API_TOKEN, COMMENTS_URL } from '../configurazione'
import AvvisoErrore from './AvvisoErrore'

class AggiungiRecensione extends Component {
  state = {
    testo: '',
    voto: '1',
    errore: null,
  }

  cambiaTesto = (e) => {
    this.setState({ testo: e.target.value })
  }

  cambiaVoto = (e) => {
    this.setState({ voto: e.target.value })
  }

  inviaRecensione = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_TOKEN}`,
        },
        body: JSON.stringify({
          comment: this.state.testo,
          rate: Number(this.state.voto),
          // l'id è quello del libro selezionato in questo momento
          elementId: this.props.bookId,
        }),
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      this.setState({ testo: '', voto: '1', errore: null })
      this.props.onCommentAdded()
    } catch (error) {
      this.setState({ errore: error.message })
    }
  }

  render() {
    return (
      <Form onSubmit={this.inviaRecensione}>
        <Form.Group className="mb-2" controlId="testoRecensione">
          <Form.Label>Recensione</Form.Label>
          <Form.Control value={this.state.testo} onChange={this.cambiaTesto} required />
        </Form.Group>

        <Form.Group className="mb-2" controlId="votoRecensione">
          <Form.Label>Valutazione</Form.Label>
          <Form.Select value={this.state.voto} onChange={this.cambiaVoto}>
            {['1', '2', '3', '4', '5'].map((voto) => (
              <option key={voto}>{voto}</option>
            ))}
          </Form.Select>
        </Form.Group>

        <Button type="submit">Invia</Button>

        {this.state.errore && <AvvisoErrore message={this.state.errore} />}
      </Form>
    )
  }
}

export default AggiungiRecensione
