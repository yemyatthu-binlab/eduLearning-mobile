import { secureStorage } from "@/utils/secureStorage";
import axios from "axios";
import { API_URL } from "../config/endpoint";

const httpClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

httpClient.interceptors.request.use(
  async (config) => {
    const authToken = await secureStorage.getToken();
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      return Promise.reject({
        status,
        data,
      });
    }

    return Promise.reject({
      status: 500,
      message: "Unexpected error. Please try again.",
    });
  }
);

export default httpClient;
