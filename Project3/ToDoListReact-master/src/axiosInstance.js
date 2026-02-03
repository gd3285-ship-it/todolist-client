import axios from 'axios';

const axiosInstance = axios.create({
  // 👇 כאן תדביקי את הכתובת של השרת שלך
 baseURL: "http://localhost:5119" 
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);

export default axiosInstance;