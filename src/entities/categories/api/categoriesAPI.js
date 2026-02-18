import axiosInstance from "../../../shared/lib/axiosInstance";

class categoriesAPI {
  static async getCategories() {
    const { data } = await axiosInstance.get("/categories");
    return data;
  }

  static async deleteCategories(id) {
    const data = await axiosInstance.delete("/categories/" + id);
    return data.status === 200;
  }

  static async createCategory(category){
    const data = await axiosInstance.post("/categories/", category)
    return data
  }

  static async updateCategory(id, category){
    const data = await axiosInstance.put("/categories/" + id, category)
    return data
  }
  
}

export default categoriesAPI;
