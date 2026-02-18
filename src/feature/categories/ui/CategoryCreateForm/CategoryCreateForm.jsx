import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import categoriesAPI from "../../../../entities/categories/api/categoriesAPI";
import queryClient from "../../../../shared/lib/queryClient";
import Loader from "../../../../widgets/Loader/Loader";

const schema = yup
  .object({
    name: yup.string().required("Название категории обязательно"),
  })
  .required();

function CategoryCreateForm() {
  const [isFormVisible, setIsFormVisible] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const createMutation = useMutation({
    mutationFn: (id) => categoriesAPI.createCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });

  const submit = async (data) => {
    createMutation.mutate(data);
    reset();
    setIsFormVisible((p) => !p)
  };

  if (createMutation.isLoading) {
    return <Loader />;
  }

  return (
    <>
      <button type="button" onClick={() => setIsFormVisible((p) => !p)}>
        {isFormVisible ? "Скрыть форму" : "Показать форму создания"}
      </button>
      {isFormVisible && (
        <form onSubmit={handleSubmit(submit)}>
          <label htmlFor="name">Название</label>
          <input
            type="text"
            className={errors.name && "error-label"}
            {...register("name")}
            id="name"
          />

          {errors.name && <p className="error">{errors.name.message}</p>}

          <button type="submit">Создать запись</button>
        </form>
      )}
    </>
  );
}

export default CategoryCreateForm;
