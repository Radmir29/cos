import React, { useContext } from "react";
import { useCategoriesQuery } from "../../../entities/categories/model/categoriesQuery";
import Loader from "../../../widgets/Loader/Loader";
import AuthContext from "../../auth/context/AuthContext";
import CategoryCreateForm from "./CategoryCreateForm/CategoryCreateForm";
import Category from "./Category";

function CategoriesList() {
  const { user } = useContext(AuthContext)

  const { data: categories = [], 
    isLoading } = useCategoriesQuery();

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div>
      {user && <CategoryCreateForm/>}
      {categories.map((category) => (
        <Category key={category.id} category={category}></Category>
      ))}
    </div>
  );
}

export default CategoriesList;
