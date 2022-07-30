import axios from 'axios';

const API = axios.create({
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Basic bmV4dGJsb2dzOlBobm1LbFVVbm5AMzQpb3A='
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
 