import React from "react";
import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import "./LoginForm.css";
import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import Loader from "../../../../widgets/Loader/Loader";
import { useNavigate } from "react-router";

const schema = yup
  .object({
    email: yup
      .string()
      .email("Некорректный email")
      .required("Поле email обязательно"),
    password: yup
      .string()
      .min(6, "Минимум 6 символов")
      .required("Поле password обязательно"),
  })
  .required();

function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const navigate = useNavigate();
  const { auth, error, isLoading } = useContext(AuthContext);

  const submit = async (data) => {
    try {
      await auth(data);
      navigate("/");
    } catch (error) {
      //
    }
  };

  if (isLoading) {
    return (
      <div className="loading">
        <Loader />
      </div>
    );
  }

  return (
    <form className="form-reg" onSubmit={handleSubmit(submit)}>
      {error && <p className="error">{error}</p>}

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

      <button type="submit" className="btn btn-primary">
        Войти
      </button>
    </form>
  );
}

export default LoginForm;
