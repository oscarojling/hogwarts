import { Outlet, useMatch } from "react-router-dom";
import BookSummary from "../../components/BookSummary";
import useFetch from "../../hooks/useFetch";
import styles from "./books.module.css";

const Books = () => {
  const isParentPage = useMatch("/books") ? true : false;

  const books = useFetch()

  return (
    <>
      <h1>Hello from books page</h1>
      {books && (
        <div className={styles.books}>
          {books.map((book, index) => (
            <BookSummary key={index} {...book} showSummary={isParentPage} />
          ))}
        </div>
      )}
      <Outlet />
    </>
  );
};
export default Books;
