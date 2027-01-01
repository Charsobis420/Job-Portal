import axiosInstance from "../Interceptor/AxiosInterceptor";

const registerUser = async (user: any) => {
    return axiosInstance.post(`/users/register`, user)
        .then(result => result.data)
        .catch(error => { throw error; });
};

const sendOtp = async (email: string) => {
    return axiosInstance.post(`/users/sendOtp/${encodeURIComponent(email)}`)
        .then(result => result.data)
        .catch(error => { throw error; });
};

const verifyOtp = async (email: string, otp: string) => {
    return axiosInstance.get(`/users/verifyOtp/${encodeURIComponent(email)}/${encodeURIComponent(otp)}`)
        .then(result => result.data)
        .catch(error => { throw error; });
};

const changePass = async (email: string, password: string, resetToken: string) => {
    return axiosInstance.post(`/users/changePass`, { email, password, resetToken })
        .then(result => result.data)
        .catch(error => { throw error; });
};

export { registerUser, sendOtp, verifyOtp, changePass };
