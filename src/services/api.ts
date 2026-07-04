import axios from "axios";

// Ganti dengan URL backend iSetial Wisdom (REST API) sebelum build production.
const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? "https://api.isetial-wisdom.example.com";

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}
