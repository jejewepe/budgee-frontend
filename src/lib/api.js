import axios from "axios";

// untuk endpoint PUBLIC (login, register)
export const apiGuest = axios.create({
  baseURL: "http://localhost:8000/api",
});

// untuk endpoint AUTHENTICATED
export const apiAuth = axios.create({
  baseURL: "http://localhost:8000/api",
});

export function setAuthToken(token) {
  apiAuth.defaults.headers.common.Authorization = `Bearer ${token}`;
}

export function clearAuthToken() {
  delete apiAuth.defaults.headers.common.Authorization;
}
