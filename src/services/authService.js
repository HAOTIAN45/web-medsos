import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:3000/api",
    withCredentials: true
});

export const registerService = async (data) => {
    const res = await api.post("/auth/register", data);
    return res.data;
};

export const loginService = async (data) => {
    const res = await api.post("/auth/login", data, { withCredentials: true });
    return res.data;
};

export const logoutService = async (data) => {
    const res = await api.post("/auth/logout", data);
    return res.data;
};

export const refreshTokenService = async () => {
    const res = await api.post("/auth/resfresh-token");
    return res.data;
};
