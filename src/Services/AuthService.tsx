import axios from "axios";
import { API_BASE_URL } from "../config/api";

const loginUser = async (login: { email: string; password: string }) => {
    return axios.post(`${API_BASE_URL}/auth/login`, login)
        .then(result => result.data)
        .catch(error => { throw error; });
};

export { loginUser };
