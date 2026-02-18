import React from "react";
import { Link } from "react-router";
import "./Header.css";
import { useContext } from "react";
import AuthContext from "../../feature/auth/context/AuthContext";


function Header() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav>
      <Link to={"/"}>{("Home")}</Link>
      <Link to={"/books"}>{("Books")}</Link>
      <Link to={"/categories"}>{("Categories")}</Link>

      {user ? (
        <>
          <a href="#">{user.username} </a>
          <a
            href="#"
            onClick={() => {
              if (confirm("Вы точно хотите выйти"));
              logout();
            }}
          >
            {("Logout")}
          </a>
        </>
      ) : (
        <>
          <Link to={"/login"}>Авторизация</Link>
          <Link to={"/reg"}>Регистрация</Link>
        </>
      )}
    </nav>
  );
}

export default Header;
