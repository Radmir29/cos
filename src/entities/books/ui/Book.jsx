import { useMutation } from "@tanstack/react-query";
import React, { useContext } from "react";
import bookAPI from "../api/bookAPI";
import queryClient from "../../../shared/lib/queryClient";
import AuthContext from "../../../feature/auth/context/AuthContext";


function Book({ book }) {
  const { user } = useContext(AuthContext);


  const deleteMutation = useMutation({
    mutationFn: (id) => bookAPI.deleteBook(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });


  const deleteHandler = async () => {
    if (confirm("Вы хотите точно удалить?")) {
      deleteMutation.mutate(book.id);
    }
  };

  return (
    <div>
      <h1>{book.title}</h1>
      <h3>{book.author}</h3>
      <p>Цена: {book.price} $ </p>
      <p>Категория: {book.category.name}</p>
      {user && (
        <>
          <button onClick={deleteHandler} disabled={deleteMutation.isPending}>
            Удалить книгу
          </button>
        </>
      )}
      {deleteMutation.isError && (
        <p style={{ color: "red" }}> {deleteMutation.error?.message} </p>
      )}
    </div>
  );
}

export default Book;
