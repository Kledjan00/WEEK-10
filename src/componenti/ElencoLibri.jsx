import { Component } from 'react'
import SchedaLibro from './SchedaLibro'

class ElencoLibri extends Component {
  render() {
    return (
      <div className="elenco-libri">
        {this.props.books.map((libro) => (
          <SchedaLibro
            key={libro.asin}
            book={libro}
            selected={libro.asin === this.props.selectedBookId}
            onSelect={this.props.onSelect}
          />
        ))}
      </div>
    )
  }
}

export default ElencoLibri
