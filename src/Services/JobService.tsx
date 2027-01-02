import axiosInstance from "../Interceptor/AxiosInterceptor";
import { cachedGet, invalidateCache } from "./apiCache";

const getUserScope = () => {
    try {
        const raw = localStorage.getItem("user");
        if (!raw) return "anon";
        const u = JSON.parse(raw);
        return u?.id ? `u${u.id}` : "anon";
    } catch {
        return "anon";
    }
};

const postJob = async (job: any) => {
    return axiosInstance.post(`/jobs/post`, job)
        .then((result) => {
            invalidateCache("jobs:");
            return result.data;
        })
        .catch((error) => { throw error; });
};

const getAllJobs = async (force = false) => {
    const scope = getUserScope();
    return cachedGet(
        `jobs:all:${scope}`,
        () => axiosInstance.get(`/jobs/getAll`).then((result) => result.data),
        60_000,
        force
    );
};

const getJob = async (id: any, force = false) => {
    const scope = getUserScope();
    return cachedGet(
        `jobs:one:${scope}:${id}`,
        () => axiosInstance.get(`/jobs/get/${id}`).then((result) => result.data),
        60_000,
        force
    );
};

const applyJob = async (id: any, applicant: any) => {
    return axiosInstance.post(`/jobs/apply/${id}`, applicant)
        .then((result) => {
            invalidateCache("jobs:");
            return result.data;
        })
        .catch((error) => { throw error; });
};

const getJobPostedBy = async (id: any, force = false) => {
    return cachedGet(
        `jobs:postedBy:${id}`,
        () => axiosInstance.get(`/jobs/postedBy/${id}`).then((result) => result.data),
        45_000,
        force
    );
};

const changeAppStatus = async (application: any) => {
    return axiosInstance.post(`/jobs/changeAppStatus`, application)
        .then((result) => {
            invalidateCache("jobs:");
            return result.data;
        })
        .catch((error) => { throw error; });
};

export { postJob, getAllJobs, getJob, applyJob, getJobPostedBy, changeAppStatus };
