import React, { useContext } from "react";
import bookAPI from "../api/bookAPI";
import Book from "./Book";
import { useQuery } from "@tanstack/react-query";
import Loader from "../../../widgets/Loader/Loader";
import BookCreateForm from "../../../feature/books/ui/BookCreateForm/BookCreateForm";
import AuthContext from "../../../feature/auth/context/AuthContext";

function BooksList() {
  const { user } = useContext(AuthContext);

  const {
    data: books = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["books"],
    queryFn: bookAPI.getBooks,
    retry: 2,
  });

  if (isLoading) {
    return (
      <div className="loading">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return <div className="error">{String(error?.message ?? error)}</div>;
  }

  return (
    <div>
      {user && <BookCreateForm />}
      {books.map((book) => (
        <Book key={book.id} book={book}></Book>
      ))}
    </div>
  );
}

export default BooksList;
