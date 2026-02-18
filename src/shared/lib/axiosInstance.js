import axios from "axios";
import userStorage from "../../feature/auth/models/userStorage";

const axiosInstance = axios.create({
  baseURL: "http://localhost:3006",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (requestObject) => {
    const accessToken = userStorage.getAccessToken();

    if (accessToken) {
      requestObject.headers.Authorization = `Bearer ${accessToken}`;
    }

    return requestObject;
  },
  (error) => {
    userStorage.clearUserStorage();
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    try {
      const originalRequest = error.config;

      const refreshToken = userStorage.getRefreshToken();
      if (error.response?.status === 401) {
      
        const { data } = await axios.post(
          "http://localhost:3006/auth/refresh",
          {
            refreshToken,
          },
        );
        if (data?.accessToken) {
          userStorage.setAccessToken(data.accessToken);
          originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
         return axiosInstance(originalRequest);
        }
      } else {
        userStorage.clearUserStorage()
      }
     
     
    } catch (error) {
      userStorage.clearUserStorage();
      return Promise.reject(error);
    }
  },
);

export default axiosInstance;
