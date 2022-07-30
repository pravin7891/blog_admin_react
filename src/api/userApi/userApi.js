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
            console.log(error.response)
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
                                        // Authorization: token
                                    }
                                });
        return res.data;
        } catch (error) {
            console.log(error)
            return error;
    }
}

export const update = async (id, payload) => {
    try {
        const res = await API.get(`${baseUrl}/users/${id}`, JSON.stringify(payload),
                                {
                                    headers: {
                                        Accept: 'application/json',
                                        "Content-Type": 'application/json',
                                        // Authorization: token
                                    }
                                });
        return res.data;
        } catch (error) {
            console.log(error.response)
            return error.response.data;
    }
}


export const getUserProfile = async () => API.get(`${baseUrl}/v1/users/profile`);