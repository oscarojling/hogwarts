import { NavLink } from 'react-router-dom'
import styles from './book-summary.module.css'

const BookSummary = ({ id, attributes, showSummary }) => {
  return (
    <NavLink className={styles.books} to={`/books/${id}`}>
      <h3>{attributes.title}</h3>
      {showSummary &&  <p>{attributes.summary}</p>}
    </NavLink>
  )
}

export default BookSummary