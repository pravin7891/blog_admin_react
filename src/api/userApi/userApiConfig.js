import axios from 'axios';

const API = axios.create({
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

API.interceptors.request.use(
    (request) => {
        request.headers['X-USER-ID'] = 12522;
        return request;
    },
    (error) => {
        return Promise.reject(error)
    }
);

export default API;
 