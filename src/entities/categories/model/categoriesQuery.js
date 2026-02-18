import { useQuery } from "@tanstack/react-query";
import categoriesAPI from "../api/categoriesAPI";

export const categoriesQueryKey = {
  all: ["categories"], // : ["categories"]
  list: () => [...categoriesQueryKey.all, "list"], //  ["categories", "list"]
  detail: (id) => [...categoriesQueryKey.all, "detail", id], // ["categories", "detail", {id}]
};

export function useCategoriesQuery() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: categoriesAPI.getCategories,
  });
}
