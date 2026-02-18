import axiosInstance from "../../../shared/lib/axiosInstance";

class bookAPI {
  static async getBooks() {
    const { data } = await axiosInstance.get("/books");
    return data;
  }

  static async deleteBook(id) {
    const data = await axiosInstance.delete("/books/" + id);
    return data.status === 200;
  }

    static async createBook(book) {
    const data = await axiosInstance.post("/books/" , book);
    return data
  }
}

export default bookAPI;
