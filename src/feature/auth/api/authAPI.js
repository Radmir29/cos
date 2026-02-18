import axiosInstance from "../../../shared/lib/axiosInstance";

class authApi {
  static async register({ username, email, password }) {
    const { data } = await axiosInstance.post("/auth/register", {
      username,
      email,
      password,
    });

    return data;
  }

  static async auth({ email, password }) {
    const { data } = await axiosInstance.post("/auth/login", {
      email,
      password,
    });
    return data;
  }

  static async logout() {
    const data = await axiosInstance.post("/auth/logout");
    return data.status === 200;
  }
}

export default authApi;
