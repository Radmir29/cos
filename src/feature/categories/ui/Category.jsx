import React, { useContext, useState } from "react";
import AuthContext from "../../auth/context/AuthContext";
import { useMutation } from "@tanstack/react-query";
import categoriesAPI from "../../../entities/categories/api/categoriesAPI";
import queryClient from "../../../shared/lib/queryClient";
import { useForm } from "react-hook-form";

function Category({ category }) {
  const { user } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      name: category.name,
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data) => categoriesAPI.updateCategory(category.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      setIsEditing(false);
    },
  });

  const updateHandler = (data) => {
    updateMutation.mutate(data);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    reset();
  };

  const deleteMutation = useMutation({
    mutationFn: (id) => categoriesAPI.deleteCategories(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  const deleteHandler = async () => {
    if (confirm("Вы точно хотите удалить ?")) {
      deleteMutation.mutate(category.id);
    }
  };

  return (
    <div style={{ borderBottom: "1px solid #ccc", padding: "10px 0" }}>
      <h1>{category.name}</h1>
      {isEditing ? (
        <form onSubmit={handleSubmit(updateHandler)}>
          <input {...register("name", { required: true })} autoFocus />
          <button type="submit" disabled={updateMutation.isPending}>
            {updateMutation.isPending ? "Сохранение..." : "Сохранить"}
          </button>
          <button type="button" onClick={cancelEditing}>
            Отмена
          </button>
        </form>
      ) : (
        <>
          {user && (
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => setIsEditing(true)}>Редактировать</button>
              <button
                onClick={deleteHandler}
                disabled={deleteMutation.isPending}
              >
                Удалить категорию
              </button>
            </div>
          )}
        </>
      )}

      {(deleteMutation.isError || updateMutation.isError) && (
        <p style={{ color: "red" }}>
          {deleteMutation.error?.message || updateMutation.error?.message}
        </p>
      )}
    </div>
  );
}

export default Category;
