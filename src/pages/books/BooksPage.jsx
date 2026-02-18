import React from "react";
import BooksList from "../../entities/books/ui/BooksList";
// import { DnD } from "../../widgets/DnD/DnD";

function BooksPage() {
  return (
    <>
      {/* <DnD /> */}

      <h1> Книги в магазине </h1>
      <BooksList />
    </>
  );
}

export default BooksPage;
