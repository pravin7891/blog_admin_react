import API from "./userApiConfig";
import { baseUrl } from "../../config";

export const getAll = async () => {
    try {
        console.log('BASEURL: ', baseUrl, process.env.REACT_APP_API_URL);
        const res = await API.get(`${baseUrl}/users`,
                                {
                                    headers: {
                                        Accept: 'application/json',
                                        "Content-Type": 'application/json',
                                        // Authorization: token
                                    }
                                });
        return res.data;
        } catch (error) {
            console.log(error)
            return error.response.data;
    }
}

export const getProfile = async () => {
    try {
        console.log('API CALL BEFORE:')
        const res = await API.get(`${baseUrl}/v1/users/profile`,
                                {
                                    headers: {
                                        Accept: 'application/json',
                                        "Content-Type": 'application/json',
                                    }
                                });
        return res.data;
        } catch (error) {
            console.log('API CALL ERROR:',error)
            return error.response.data;
    }
}

export const updateProfile = async (payload) => {
    try {
        const res = await API.patch(`${baseUrl}/v1/users/profile`, JSON.stringify(payload),
                                {
                                    headers: {
                                        Accept: 'application/json',
                                        "Content-Type": 'application/json',
                                    }
                                });
        return res.data;
        } catch (error) {
            console.log(error)
            return error.response.data;
    }
}


export const getUserProfile = async () => API.get(`${baseUrl}/v1/users/profile`);

export const logout = async () => {
    try {
        const res = await API.post(`${baseUrl}/v1/users/logout`,
                                {
                                    headers: {
                                        Accept: 'application/json',
                                        "Content-Type": 'application/json',
                                    }
                                });
        return res.data;
        } catch (error) {
            console.log(error)
            return error.response.data;
    }
}