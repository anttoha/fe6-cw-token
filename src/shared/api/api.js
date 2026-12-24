import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const api = axios.create({
    baseURL: "https://dummyjson.com",
});

api.interceptors.request.use(config => {
    const token = localStorage.getItem("token");
    if (!token) return config;
    config.headers.Authorization = `Bearer ${token}`;

    return config;
});

// {
//   "id": 1,
//   "username": "emilys",
//   "firstName": "Emily",
//   "email": "emily.johnson@x.dummyjson.com",
//   "accessToken": "eyJhbGciOiJIUzI1NiIs...",
//   "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
// }
export const loginUser = createAsyncThunk("auth/login", async (credentials, thunkAPI) => {
    try {
        const response = await api.post("/auth/login", credentials);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ?? "Не вдалося увійти");
    }
});

export const getProfile = createAsyncThunk("auth/getProfile", async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
        const response = await api.get("/auth/me");
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ?? "Не вдалося завантажити профіль");
    };
});