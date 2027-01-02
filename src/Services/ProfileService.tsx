import axiosInstance from "../Interceptor/AxiosInterceptor";
import { cachedGet, invalidateCache } from "./apiCache";

const getProfile = async (id: any, force = false) => {
    return cachedGet(
        `profiles:one:${id}`,
        () => axiosInstance.get(`/profiles/get/${id}`).then((result) => result.data),
        60_000,
        force
    );
};

const updateProfile = async (profile: any) => {
    return axiosInstance.put(`/profiles/update`, profile)
        .then((result) => {
            invalidateCache("profiles:");
            return result.data;
        })
        .catch((error) => { throw error; });
};

const getAllProfiles = async (force = false) => {
    return cachedGet(
        `profiles:all`,
        () => axiosInstance.get(`/profiles/getAll`).then((result) => result.data),
        60_000,
        force
    );
};

export { getProfile, updateProfile, getAllProfiles };
