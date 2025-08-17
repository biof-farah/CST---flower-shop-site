export const DataModule = {
  getItemById(id) {
    return JSON.parse(localStorage.getItem(id));
  },
  saveToLocalStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
};
