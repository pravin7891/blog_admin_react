import axios from 'axios';
import { store, currentState } from '../../app/store';
const API = axios.create({
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

API.interceptors.request.use(
    (request) => {
        request.headers['Authorization'] = `Bearer ${store.getState().auth.access_token}`;
        //console.log('HEADERS SET',store.getState().auth.access_token);
        return request;
    },
    (error) => {
        return Promise.reject(error);
    }
);

API.interceptors.response.use(
  (data) => {  
    console.error('AXIOS Interceptor Onfulfill: ', data);
    return data; },
  (error) => {
    console.error('AXIOS Interceptor error: ', error);
        return Promise.reject(error);
  }
)

export default API;
 