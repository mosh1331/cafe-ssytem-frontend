import axios from "axios";
import { storage,STORAGE_KEYS } from "../utils/storageHelper";

const { REACT_APP_API_BASE_URL, REACT_APP_API_AUTH_URL } = process.env;
console.log(process.env,'REACT_APP_API_AUTH_URL ss')


/* ----------------------------------------
   LOGOUT HANDLER
---------------------------------------- */
export const logoutUser = () => {
  storage.remove(STORAGE_KEYS.ACCESS_TOKEN);
  storage.remove(STORAGE_KEYS.REFRESH_TOKEN);
  window.location.href = "/login";
};

/* ----------------------------------------
   REFRESH TOKEN QUEUE HANDLER
---------------------------------------- */
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

/* ----------------------------------------
   CREATE AXIOS INSTANCE
---------------------------------------- */
const createAPI = (baseURL) => {
  const api = axios.create({
    baseURL,
    headers: {
      Accept: "application/json",
    },
  });

  /* ---------- REQUEST INTERCEPTOR ---------- */
  api.interceptors.request.use(
    (config) => {
      const token = storage.get(STORAGE_KEYS.ACCESS_TOKEN);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  /* ---------- RESPONSE INTERCEPTOR ---------- */
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      // Skip login & refresh endpoints
      if (
        originalRequest.url.includes("/login") ||
        originalRequest.url.includes("/refresh")
      ) {
        return Promise.reject(error);
      }

      if (error.response?.status === 401 && !originalRequest._retry) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          }).then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const refreshToken = storage.get(STORAGE_KEYS.REFRESH_TOKEN);

          if (!refreshToken) {
            logoutUser();
            return Promise.reject(error);
          }

          const { data } = await axios.post(
            `${REACT_APP_API_AUTH_URL}/refresh`,
            { refreshToken }
          );

          const newAccessToken = data.accessToken;

          storage.set(STORAGE_KEYS.ACCESS_TOKEN, newAccessToken);

          processQueue(null, newAccessToken);

          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        } catch (err) {
          processQueue(err, null);
          logoutUser();
          return Promise.reject(err);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    }
  );

  return api;
};

/* ----------------------------------------
   API INSTANCES
---------------------------------------- */
console.log(REACT_APP_API_AUTH_URL,'REACT_APP_API_AUTH_URL')
export const mainAPI = createAPI(REACT_APP_API_BASE_URL);
export const authAPI = createAPI(REACT_APP_API_AUTH_URL);

export default {
  mainAPI,
  authAPI,
};
