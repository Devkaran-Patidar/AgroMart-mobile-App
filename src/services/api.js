import axios from "axios";

import { appConfig } from "../config/appConfig";

export const api = axios.create({
  baseURL: appConfig.apiBaseUrl,
  timeout: 15000,
});

export const getRequest = async (path) => {
  const response = await api.get(path);
  return response.data;
};