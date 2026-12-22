import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const api = axios.create({
    baseURL: "https://dummyjson.com",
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
        const response = await api.get("/auth/login", credentials);
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ?? "Не вдалося увійти");
    }
});

export const getProfile = createAsyncThunk("auth/getProfile", async (_, thunkAPI) => {
    const token = thunkAPI.getState().auth.token;
    try {
        const response = await api.get("/auth/me", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.response?.data?.message ?? "Не вдалося завантажити профіль");
    }
});