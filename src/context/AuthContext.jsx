import { useState, useEffect, createContext } from "react";
import { loginService, logoutService, refreshTokenService } from "../services/authService";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [accessToken, setAccessToken] = useState("");

    const login = async (credentials) => {
        const res = await loginService(credentials);
        setUser(res.data.user);
        setAccessToken(res.data.accessToken);
    };

    const logout = async () => {
        await logoutService();
        setUser(null);
        setAccessToken("");
    };

    const refresh = async () => {
        const res = await refreshTokenService();
        setAccessToken(res.data.accessToken);
    };

    useEffect(() => {
        const interval = setInterval(refresh, 840000);
        return () => clearInterval(interval);
    }, []);

    return (
        <AuthContext.Provider value={{ user, accessToken, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
};