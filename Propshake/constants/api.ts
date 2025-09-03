// api.ts
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { Alert } from "react-native";
import * as RootNavigation from "../navigation/rootNavigation"; // <-- import here

const api = axios.create({
  baseURL: "https://app.propshake.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(async (config) => {
  try {
    const token = await SecureStore.getItemAsync("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {
    console.error("Error fetching token:", e);
  }
  const fullUrl = `${config.baseURL || ""}${config.url || ""}`;
  console.log("Intercepted URL:", fullUrl);
  return config;
});

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401 || status === 400) {
        await SecureStore.deleteItemAsync("token");
        Alert.alert("Session expired", "Please log in again.");
        
        // Navigate back to login via root ref
        RootNavigation.navigate("Auth"); // or "Login" if nested inside AuthNavigation
      }
    }
    return Promise.reject(error);
  }
);

export default api;
