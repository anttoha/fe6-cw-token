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
        thunkAPI.rejectWithValue(error.response?.data?.message ?? "Не вдалося завантажити профіль");
    }
});