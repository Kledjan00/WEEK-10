import { ListGroup } from 'react-bootstrap'
import SingolaRecensione from './SingolaRecensione'

const ListaRecensioni = ({ comments, onDelete }) => (
  <ListGroup as="ul">
    {comments.map((comment) => (
      <SingolaRecensione key={comment._id} comment={comment} onDelete={onDelete} />
    ))}
  </ListGroup>
)

export default ListaRecensioni
