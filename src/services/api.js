import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { appConfig } from "../config/appConfig";

export const api = axios.create({
  baseURL: appConfig.apiBaseUrl,
  timeout: 15000,
});

// Automatically inject JWT token into requests if it exists
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const getRequest = async (path) => {
  const response = await api.get(path);
  return response.data;
};