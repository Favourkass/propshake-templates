import axios from "axios";
// If you store token in SecureStore or AsyncStorage, import accordingly
import AsyncStorage from "@react-native-async-storage/async-storage";

const api = axios.create({
  baseURL: "https://app.propshake.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercept requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token"); // change key to match your storage
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  const fullUrl = `${config.baseURL || ""}${config.url || ""}`;
  console.log("Intercepted URL:", fullUrl, token);

  return config;
});

export default api;
