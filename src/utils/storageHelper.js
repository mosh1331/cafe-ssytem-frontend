export const STORAGE_KEYS = {
  ACCESS_TOKEN: "beegum_access_token",
  REFRESH_TOKEN: "beegum_refresh_token",
};

export const storage = {
  get: (key) => localStorage.getItem(key),
  set: (key, value) => localStorage.setItem(key, value),
  remove: (key) => localStorage.removeItem(key),
  clear: () => localStorage.clear(),
};
