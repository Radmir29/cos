import React, { useState } from "react";

import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";

import "./BookCreateForm.css";
// import categoriesAPI from "../../../../entities/categories/api/categoriesAPI";
import { useMutation } from "@tanstack/react-query";
import bookAPI from "../../../../entities/books/api/bookAPI";
import queryClient from "../../../../shared/lib/queryClient";
import Loader from "../../../../widgets/Loader/Loader";
import { useCategoriesQuery } from "../../../../entities/categories/model/categoriesQuery";

const schema = yup
  .object({
    title: yup.string().required("Поле Название книги обязательно"),
    author: yup.string().required("Поле Автор обязательно"),
    price: yup
      .number()
      .typeError("Только цифры!")
      .required("Поле Цена обязательно"),
    isbn: yup.string(),
    stock: yup
      .number()
      .typeError("Только цифры!")
      .required("Поле Кол-во обязательно"),
    image: yup.string(),
    categoryId: yup
      .number()
      .typeError("Выберите пункт из списка!")
      .required("Выберите категорию"),
  })
  .required();

function BookCreateForm() {
  const [isFormVisible, setIsFormVisible] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(schema),
  });

  const { data: categories = [], isLoading } = useCategoriesQuery();
  console.log(categories);
  

  const createMutation = useMutation({
    mutationFn: (id) => bookAPI.createBook(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });

  const submit = async (data) => {
    createMutation.mutate(data);
    reset()
    setIsFormVisible((p) => !p)
  };

  if (createMutation.isLoading) {
    return <Loader />;
  }

  return (
    <>
      <button
        type="button"
        className="form-toggle"
        onClick={() => setIsFormVisible((p) => !p)}
      >
        {isFormVisible ? "Скрыть форму" : "Показать форму создания"}
      </button>
      {isFormVisible && (
        <form className="form-create-book" onSubmit={handleSubmit(submit)}>
          <label htmlFor="title">Название книги</label>
          <input
            className={errors.title && "error-label"}
            {...register("title")}
            id="title"
          ></input>
          {errors.title && <p className="error">{errors.title.message}</p>}

          <label htmlFor="author">Автор</label>
          <input
            className={errors.author && "error-label"}
            {...register("author")}
            id="author"
          ></input>
          {errors.author && <p className="error">{errors.author.message}</p>}

          <label htmlFor="price">Цена</label>
          <input
            type="number"
            className={errors.price && "error-label"}
            {...register("price")}
            id="price"
          ></input>
          {errors.price && <p className="error">{errors.price.message}</p>}

          <label htmlFor="isbn">ISBN</label>
          <input
            className={errors.isbn && "error-label"}
            {...register("isbn")}
            id="isbn"
          ></input>
          {errors.isbn && <p className="error">{errors.isbn.message}</p>}

          <label htmlFor="stock">Количество</label>
          <input
            className={errors.stock && "error-label"}
            {...register("stock")}
            id="stock"
          ></input>
          {errors.stock && <p className="error">{errors.stock.message}</p>}

          <label htmlFor="image">Картинка</label>
          <input
            className={errors.image && "error-label"}
            {...register("image")}
            id="image"
          ></input>
          {errors.image && <p className="error">{errors.image.message}</p>}

          <label htmlFor="categoryId">Категория</label>
          <select
            className={errors.image && "error-label"}
            {...register("categoryId")}
            id="categoryId"
          >
            <option value="">Выберите пункт</option>
            {isLoading ? (
              <option value="">Loading...</option>
            ) : (
              categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))
            )}
          </select>

          {errors.categoryId && (
            <p className="error">{errors.categoryId.message}</p>
          )}

          <button type="submit">Создать запись</button>
        </form>
      )}
    </>
  );
}

export default BookCreateForm;
