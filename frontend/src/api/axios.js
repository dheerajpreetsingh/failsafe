import axios from "axios";


// ======================================================
// CREATE AXIOS INSTANCE
// ======================================================

const api = axios.create({

    baseURL: "http://127.0.0.1:8000",

    headers: {
        "Content-Type": "application/json",
    },
});


// ======================================================
// REQUEST INTERCEPTOR
// ======================================================
// Automatically attaches JWT token to requests.
// ======================================================

api.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem(
            "access_token"
        );

        if (token) {

            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },

    (error) => {

        return Promise.reject(error);
    }
);


// ======================================================
// RESPONSE INTERCEPTOR
// ======================================================
// Handles global API errors.
// ======================================================

api.interceptors.response.use(

    (response) => {

        return response;
    },

    (error) => {

        console.error(
            "API Error:",
            error.response?.data || error.message
        );

        return Promise.reject(error);
    }
);


// ======================================================
// EXPORT AXIOS INSTANCE
// ======================================================

export default api;