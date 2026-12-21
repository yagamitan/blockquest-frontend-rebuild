export const accountStorage = {
  getItem(key) {
    return sessionStorage.getItem("token") ? localStorage.getItem(key) : null;
  },
  setItem(key, value) {
    if (sessionStorage.getItem("token")) localStorage.setItem(key, value);
  },
};
