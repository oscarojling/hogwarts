import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";

const Book = () => {
  const { id } = useParams();
  const book= useFetch(id);

  return (
    <>
      {book && (
        <div>
          <h1>{book.attributes.title}</h1>
          <p>{book.attributes.summary}</p>
          <p>{book.attributes.dedication}</p>
        </div>
      )}
    </>
  );
};

export default Book;
