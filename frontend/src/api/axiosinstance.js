import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:3030", withCredentials: true })

const refreshAPI = axios.create({ baseURL: "http://localhost:3030", withCredentials: true })


API.interceptors.response.use(
    (response) => response, async (error) => {

        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {

            originalRequest._retry = true

            try {
                await refreshAPI.post("/refresh-token");

                return API(originalRequest)
            }
            catch (refreshError) {

                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error); 
    })

export default API           