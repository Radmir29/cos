import { createBrowserRouter } from "react-router";
import Layout from "../layouts/Layout";
import BookPage from "../../pages/books/BookPage";
import BooksPage from "../../pages/books/BooksPage";
import CategoriesPage from "../../pages/categories/CategoriesPage";
import LoginPage from "../../pages/auth/LoginPage";
import RegisterPage from "../../pages/auth/RegisterPage";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <BooksPage />,
      },
      {
        path: "/books",
        element: <BooksPage />,
      },
      {
        path: "books/:id",
        element: <BookPage />,
      },
      {
        path: "categories",
        element: <CategoriesPage />,
      },

      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "reg",
        element: <RegisterPage />,
      },
    ],
  },
]);

export default routes;
