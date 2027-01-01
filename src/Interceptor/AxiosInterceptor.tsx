import axios, { InternalAxiosRequestConfig } from "axios";
import { API_BASE_URL } from "../config/api";

const axiosInstance = axios.create({
    baseURL: API_BASE_URL
});

let responseInterceptorId: number | null = null;

axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const setupResponseInterceptor = (navigate: (path: string) => void) => {
    if (responseInterceptorId !== null) {
        axiosInstance.interceptors.response.eject(responseInterceptorId);
    }
    responseInterceptorId = axiosInstance.interceptors.response.use(
        (response) => response,
        (error) => {
            if (error.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            }
            return Promise.reject(error);
        }
    );
};

export default axiosInstance;
