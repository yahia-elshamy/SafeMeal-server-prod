import axios from "axios";

const api = axios.create({
    // تم التعديل هنا: استخدام مسار نسبي بدلاً من رابط ثابت
    baseURL: "/api" 
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;