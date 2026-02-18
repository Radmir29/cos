const userStorage = {
  getAccessToken: () => localStorage.getItem("access"),
  getRefreshToken: () => localStorage.getItem("refresh"),
  setAccessToken: (token) => localStorage.setItem("access", token),
  setRefreshToken: (token) => localStorage.setItem("refresh", token),

  setUserStorage: (user) => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    }
  },

  getUserStorage: () => {
    const user = localStorage.getItem("user");
    if (user) {
      return JSON.parse(user);
    }
  },

  clearUserStorage: () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
  },
};

export default userStorage;