// non ha stato: sa se è selezionato dalle props e, al click, avvisa App con onSelect
const SchedaLibro = ({ book, selected, onSelect }) => (
  <div className="libro-box">
    <button
      className={selected ? 'libro-bottone libro-selezionato' : 'libro-bottone'}
      onClick={() => onSelect(book.asin)}
    >
      <img className="libro-copertina" src={book.img} alt={book.title} />
      <span className="libro-titolo">{book.title}</span>
    </button>
  </div>
)

export default SchedaLibro
