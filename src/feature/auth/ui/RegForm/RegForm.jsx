import React from "react";
import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import "./RegForm.css";
import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import Loader from "../../../../widgets/Loader/Loader";
import { useNavigate } from "react-router";

const schema = yup
  .object({
    username: yup.string().required("Поле username обязательно"),
    email: yup
      .string()
      .email("Некорректный email")
      .required("Поле email обязательно"),
    password: yup
      .string()
      .min(6, "Минимум 6 символов")
      .required("Поле password обязательно"),
    rpassword: yup
      .string()
      .min(6, "Минимум 6 символов")
      .oneOf([yup.ref("password")], "Пароли не совпадают")
      .required("Поле rpassword обязательно"),
  })
  .required();

function RegForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const navigate = useNavigate();
  const { register: registerFn, error, isLoading } = useContext(AuthContext);

  const submit = async (data) => {
    try {
      await registerFn(data);
      navigate("/");
    } catch (error) {
      //
    }
  };

  if (isLoading) {
    return (
      <div className="loading">
        <Loader />{" "}
      </div>
    );
  }

  return (
    <form className="form-reg" onSubmit={handleSubmit(submit)}>
      {error && <p className="error">{error}</p>}

      <label htmlFor="username">Имя пользователь</label>
      <input
        className={errors.username && "error-label"}
        {...register("username")}
        id="username"
      ></input>
      {errors.username && <p className="error">{errors.username.message}</p>}

      <label htmlFor="email">Почта</label>
      <input
        className={errors.email && "error-label"}
        {...register("email", { required: true })}
        id="email"
      ></input>
      {errors.email && <p className="error">{errors.email.message}</p>}

      <label htmlFor="password">Пароль</label>
      <input
        className={errors.password && "error-label"}
        {...register("password")}
        id="password"
      ></input>
      {errors.password && <p className="error">{errors.password.message}</p>}

      <label htmlFor="rpassword">Повторить пароль</label>
      <input {...register("rpassword")} id="rpassword"></input>
      {errors.rpassword && <p className="error">{errors.rpassword.message}</p>}
      <button type="submit" className="btn btn-primary">
        Зарегистрироваться{" "}
      </button>
    </form>
  );
}

export default RegForm;
