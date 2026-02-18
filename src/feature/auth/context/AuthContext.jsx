import { useState } from "react";
import { createContext } from "react";
import userStorage from "../models/userStorage";
import authApi from "../api/authAPI";

const AuthContext = createContext(null);

export default AuthContext;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const user = userStorage.getUserStorage();
    return user || null;
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setIsErrors] = useState(null);

  const register = async ({ username, email, password }) => {
    setIsErrors(null);
    setIsLoading(true);
    try {
      const data = await authApi.register({ username, email, password });

      setUserToStorage(data);
    } catch (error) {
      setIsErrors(error.response?.data.error || error.message || "Failed ");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const auth = async ({ email, password }) => {
    setIsErrors(null);
    setIsLoading(true);
    try {
      const data = await authApi.auth({ email, password });

      setUserToStorage(data);
    } catch (error) {
      setIsErrors(error.response?.data.error || error.message || "Failed ");
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    const result = await authApi.logout();
    if (result) {
      setUser(null);
      userStorage.clearUserStorage();
    }
  };

  function setUserToStorage(user) {
    setUser(user.user);
    userStorage.setUserStorage(user.user);
    userStorage.setAccessToken(user.accessToken);
    userStorage.setRefreshToken(user.refreshToken);
  }

  // TODO меморизировать (что бы это не значило)
  const value = {
    user,
    setUser,
    isLoading,
    error,
    register,
    logout,
    auth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
