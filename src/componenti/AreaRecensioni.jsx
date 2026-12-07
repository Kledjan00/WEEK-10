import { Component } from 'react'
import { API_TOKEN, COMMENTS_URL } from '../configurazione'
import AggiungiRecensione from './AggiungiRecensione'
import ListaRecensioni from './ListaRecensioni'
import AvvisoErrore from './AvvisoErrore'

class AreaRecensioni extends Component {
  state = {
    comments: [],
    errore: null,
  }

  componentDidUpdate(prevProps) {
    // quando cambia il libro selezionato (nuovo id nelle props) carico le sue recensioni.
    // L'if è fondamentale: fetchComments fa setState, che fa ripartire componentDidUpdate:
    // senza il confronto con prevProps si creerebbe un ciclo infinito
    if (prevProps.bookId !== this.props.bookId) {
      this.fetchComments()
    }
  }

  fetchComments = async () => {
    try {
      if (!API_TOKEN) throw new Error('manca VITE_API_TOKEN nel file .env')

      const response = await fetch(COMMENTS_URL + this.props.bookId, {
        headers: { Authorization: `Bearer ${API_TOKEN}` },
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      const comments = await response.json()
      this.setState({ comments: comments, errore: null })
    } catch (error) {
      this.setState({ errore: error.message })
    }
  }

  deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${API_TOKEN}` },
      })
      if (!response.ok) throw new Error(`errore HTTP ${response.status}`)

      const comments = this.state.comments.filter((comment) => comment._id !== id)
      this.setState({ comments: comments, errore: null })
    } catch (error) {
      this.setState({ errore: error.message })
    }
  }

  render() {
    const { comments, errore } = this.state

    // la sezione è sempre visibile: senza libro mostra solo un messaggio
    if (!this.props.bookId) {
      return <p>Seleziona un libro per leggere le recensioni.</p>
    }

    return (
      <>
        {errore && <AvvisoErrore message={errore} />}

        <AggiungiRecensione bookId={this.props.bookId} onCommentAdded={this.fetchComments} />

        <h3 className="fs-6 mt-3">Recensioni</h3>
        <ListaRecensioni comments={comments} onDelete={this.deleteComment} />
      </>
    )
  }
}

export default AreaRecensioni
